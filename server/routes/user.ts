import { Router, Request, Response } from "express";
import { register, login, refresh } from "../controller/authController";
import { verifyToken } from "../middleware/verifyToken";
import User from "../model/User";

interface AuthRequest extends Request {
  userId?: string;
}

const router = Router();

router.post("/register", register);

router.post("/login", login);

router.post("/refresh", refresh);

router.get("/user", verifyToken, async (req: AuthRequest, res: Response) => {
  const userid = req.userId;
  const user = await User.findById(userid).select("-password");
  res.json(user);
});

export default router;