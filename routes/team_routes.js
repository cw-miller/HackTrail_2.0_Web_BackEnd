import express from "express";
import { checkAuthorized } from "../middleware/checkAuthorized.js";
import { getAllTeams, getTeam, updateTeam, deleteTeam } from "../controllers/team_controller.js";
import { speedLimiter, strictLimiter } from "../middleware/limiters.js";
const teamRouter = express.Router();

teamRouter.get("/teams", getAllTeams);
teamRouter.get("/teams/:id", getTeam);
teamRouter.put("/teams/:id", speedLimiter, strictLimiter, checkAuthorized, updateTeam);
teamRouter.delete("/teams/:id", speedLimiter, strictLimiter, checkAuthorized, deleteTeam);

export default teamRouter;