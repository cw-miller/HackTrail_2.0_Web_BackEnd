import { registerUser, registerTeam } from "../controllers/register_controller.js";
import { speedLimiter, strictLimiter } from "../middleware/limiters.js";
const registerRouter = express.Router();
import express from "express";

registerRouter.post("/registration/team", speedLimiter, strictLimiter, registerTeam);
registerRouter.post("/registration/user", speedLimiter, strictLimiter, registerUser);

export default registerRouter;