import Mathlib

namespace EFMW.Coordination

def J (p : ℝ × ℝ) : ℝ × ℝ := (-p.2, p.1)

theorem J_sq (p : ℝ × ℝ) : J (J p) = (-p.1, -p.2) := by
  rcases p with ⟨x,y⟩
  simp [J]

theorem J_four (p : ℝ × ℝ) : J (J (J (J p))) = p := by
  rcases p with ⟨x,y⟩
  simp [J]

theorem complex_bridge (x y : ℝ) :
    (⟨-y,x⟩ : ℂ) = Complex.I * ⟨x,y⟩ := by
  apply Complex.ext <;> simp [Complex.mul_re, Complex.mul_im]

def contract (c q x : ℝ) := c + q * (x-c)

theorem residual_identity (c q x : ℝ) :
    contract c q x - x = (q-1)*(x-c) := by
  unfold contract
  ring

theorem wrong_fixed_center (c s q : ℝ) (h : c ≠ s) :
    contract c q c = c ∧ c ≠ s := by
  exact ⟨by simp [contract], h⟩

theorem correction_identity (c s η : ℝ) :
    c + η*(s-c) - s = (1-η)*(c-s) := by ring

theorem indistinguishable {W O A : Type*} (observe : W → O)
    (decide : O → A) (w v : W) (h : observe w = observe v) :
    decide (observe w) = decide (observe v) := congrArg decide h

end EFMW.Coordination
