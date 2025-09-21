import router from "express";
import { suggestWithAi,askAi,getBudgetPlan } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const aiRouter = router();
aiRouter.post("/suggest", protect, suggestWithAi);
aiRouter.post("/ask", protect, askAi);
aiRouter.post("/budget-plan", protect, getBudgetPlan);
export default aiRouter;