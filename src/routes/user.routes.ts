import { Router } from "express";
import {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    enableUser,
    disableUser,
} from "../controllers/user.controller";

const router = Router();

router.post("/enable", enableUser);
router.post("/disable", disableUser);
router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
