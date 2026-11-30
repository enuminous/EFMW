#!/usr/bin/env python3
"""Bounded, read-only public-repository corpus index. Never execute upstream code."""
import argparse, base64, concurrent.futures, hashlib, json, os, pathlib, re, sqlite3, sys, time, urllib.request, urllib.error
ROOT=pathlib.Path(__file__).resolve().parent
MAN=json.loads((ROOT/"repositories.json").read_text())
RELEVANT=json.loads((ROOT/"source-map.json").read_text())
LIMIT=262144
MAX_DOCS=5
SAFE_NAME=re.compile(r"^enuminous/[A-Za-z0-9_.-]+$")
SAFE_SHA=re.compile(r"^[0-9a-f]{40}$")
TEXT={".md",".rst",".txt",".lean",".py",".js",".ts",".json",".csv",".toml",".yaml",".yml"}
SKIP=re.compile(r"(^|/)(\.env[^/]*|\.git|node_modules|\.lake|vendor|dist|secrets?[^/]*|credentials?[^/]*|.*\.(pem|key|p12|pfx))($|/)",re.I)
def api(path):
    if not path.startswith("/repos/enuminous/"): raise ValueError("scope")
    headers={"Accept":"application/vnd.github+json","User-Agent":"EFMW-master-engine","X-GitHub-Api-Version":"2022-11-28"}
    token=os.getenv("GITHUB_TOKEN")
    if token: headers["Authorization"]="Bearer "+token
    for attempt in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request("https://api.github.com"+path,headers=headers),timeout=35) as f:
                return json.load(f)
        except urllib.error.HTTPError as e:
            if e.code in (403,429,500,502,503,504) and attempt==0:
                time.sleep(min(30,int(e.headers.get("Retry-After","3")))); continue
            raise
        except (TimeoutError,urllib.error.URLError):
            if attempt==0: time.sleep(2); continue
            raise
def priority(p):
    name=pathlib.PurePosixPath(p).name.lower()
    return (0 if name=="readme.md" else 1 if any(k in name for k in ("protocol","claims","paper","report","audit","proof","model","spec")) else 2 if "/" not in p else 3,p.count("/"),p.lower())
def ingest_one(row):
    repo=row["repo"]; branch=row["branch"]
    out={"repo":repo,"branch":branch,"status":"UNRESOLVED","files":0,"indexed":0,"truncated":False,"errors":[],"commit":None}
    paths=[]; docs=[]
    if row["visibility"]!="public" or not SAFE_NAME.fullmatch(repo): return out,paths,docs
    try:
        from urllib.parse import quote
        c=api("/repos/"+repo+"/commits/"+quote(branch,safe=""))
        sha=c["sha"]; tree=c["commit"]["tree"]["sha"]
        if not SAFE_SHA.fullmatch(sha) or not SAFE_SHA.fullmatch(tree): raise ValueError("bad pin")
        out["commit"]=sha; out["tree"]=tree
        t=api("/repos/"+repo+"/git/trees/"+tree+"?recursive=1")
        out["truncated"]=bool(t.get("truncated"))
        paths=[(b["path"],b["sha"],b.get("size"),b.get("mode")) for b in t.get("tree",[]) if b.get("type")=="blob"]
        out["files"]=len(paths)
        desired={x["path"] for x in RELEVANT if x["repo"]==repo}
        eligible=[b for b in paths if b[3] in ("100644","100755") and b[2] is not None and b[2]<=LIMIT and not SKIP.search(b[0]) and pathlib.PurePosixPath(b[0]).suffix.lower() in TEXT]
        out["eligible_text_files"]=len(eligible)
        ranked=sorted(eligible,key=lambda x:(0 if x[0] in desired else 1,priority(x[0])))
        chosen=ranked[:MAX_DOCS]
        for p,bsha,size,mode in chosen:
            try:
                if not SAFE_SHA.fullmatch(bsha): raise ValueError("bad blob")
                blob=api("/repos/"+repo+"/git/blobs/"+bsha)
                raw=base64.b64decode(blob["content"])
                if len(raw)>LIMIT or b"\x00" in raw: raise ValueError("not bounded text")
                if hashlib.sha1(("blob "+str(len(raw))+"\x00").encode()+raw).hexdigest()!=bsha: raise ValueError("blob hash mismatch")
                docs.append((repo,sha,p,bsha,raw.decode("utf-8")))
            except Exception as e: out["errors"].append({"path":p,"error":type(e).__name__})
        out["indexed"]=len(docs);out["missing_priority"]=sorted(desired-{d[2] for d in docs})
        out["status"]="INDEXED_BOUNDED" if docs and not out["truncated"] and not out["errors"] and not out["missing_priority"] else "PARTIAL"
        if not paths: out["status"]="EMPTY_OR_UNRESOLVED"
    except Exception as e: out["errors"].append({"error":type(e).__name__})
    return out,paths,docs
def schema(db):
    db.executescript("CREATE TABLE repositories(repo TEXT PRIMARY KEY,commit_sha TEXT,status TEXT,receipt TEXT); CREATE TABLE files(repo TEXT,path TEXT,blob_sha TEXT,size INTEGER,mode TEXT,PRIMARY KEY(repo,path)); CREATE VIRTUAL TABLE documents USING fts5(repo UNINDEXED,commit_sha UNINDEXED,path UNINDEXED,blob_sha UNINDEXED,body);")
def main():
    p=argparse.ArgumentParser();p.add_argument("--out",default="master-corpus");p.add_argument("--query");p.add_argument("--self-test",action="store_true");p.add_argument("--workers",type=int,default=6);args=p.parse_args()
    out=pathlib.Path(args.out)
    if args.self_test:
        db=sqlite3.connect(":memory:");schema(db);db.execute("INSERT INTO documents VALUES(?,?,?,?,?)",("enuminous/test","0"*40,"README.md","0"*40,"Cassandra evidence"));assert db.execute("SELECT count(*) FROM documents WHERE documents MATCH ?",("Cassandra",)).fetchone()[0]==1;print("PASS index schema and retrieval");return
    if args.query is not None:
        db=sqlite3.connect(str(out/"corpus.sqlite"))
        for x in db.execute("SELECT repo,commit_sha,path,blob_sha,snippet(documents,4,'[',']',' … ',25) FROM documents WHERE documents MATCH ? ORDER BY rank LIMIT 20",(args.query,)):print(json.dumps(x,ensure_ascii=False))
        return
    out.mkdir(parents=True,exist_ok=True); dest=out/"corpus.sqlite"
    if dest.exists(): raise SystemExit("Choose a new output directory; never overwrite a prior receipt.")
    db=sqlite3.connect(str(dest));schema(db)
    receipts=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1,min(8,args.workers))) as pool:
        for r,paths,docs in pool.map(ingest_one,MAN["repositories"]):
            receipts.append(r)
            db.execute("INSERT INTO repositories VALUES(?,?,?,?)",(r["repo"],r["commit"],r["status"],json.dumps(r)))
            db.executemany("INSERT INTO files VALUES(?,?,?,?,?)",[(r["repo"],*x) for x in paths])
            db.executemany("INSERT INTO documents VALUES(?,?,?,?,?)",docs)
            db.commit()
            print(r["repo"],r["status"],r["files"],r["indexed"],flush=True)
    gates=[]
    for source in RELEVANT:
        found=db.execute("SELECT commit_sha,blob_sha FROM documents WHERE repo=? AND path=?",(source["repo"],source["path"])).fetchone()
        gates.append({**source,"available":bool(found),"commit":found[0] if found else None,"blob":found[1] if found else None})
    summary={"schema":"efmw-master-receipt/1","manifest_repos":len(receipts),"indexed_repos":sum(r["indexed"]>0 for r in receipts),"complete_bounded":sum(r["status"]=="INDEXED_BOUNDED" for r in receipts),"partial_or_unresolved":sum(r["status"]!="INDEXED_BOUNDED" for r in receipts),"file_paths":sum(r["files"] for r in receipts),"text_docs":sum(r["indexed"] for r in receipts),"priority_sources":gates,"repos":receipts,"scope":"Public branch pins and returned tree metadata plus at most five UTF-8 text files per repo, each at most 256 KiB; all unindexed bytes and truncated trees outside coverage."}
    (out/"receipt.json").write_text(json.dumps(summary,indent=2)+"\n")
    db.close()
    print("CORPUS_SUMMARY "+json.dumps({k:v for k,v in summary.items() if k not in ("repos","priority_sources")}),flush=True)
    print("SOURCE_GATE "+("PASS" if all(g["available"] for g in gates) else "UNRESOLVED"),flush=True)
    if not all(g["available"] for g in gates):sys.exit(2)
if __name__=="__main__":main()
