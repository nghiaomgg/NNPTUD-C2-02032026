import { Request, Response } from "express";
import User from "../models/user.model";

// Tạo user mới
export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, password, email, fullName, avatarUrl, role } = req.body;
        const user = new User({ username, password, email, fullName, avatarUrl, role });
        const savedUser = await user.save();
        res.status(201).json({ success: true, data: savedUser });
    } catch (error: any) {
        if (error.code === 11000) {
            res.status(400).json({ success: false, message: "Username hoặc email đã tồn tại" });
            return;
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy tất cả users (chỉ lấy chưa bị xoá, populate role)
export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.find({ isDeleted: false }).populate("role");
        res.status(200).json({ success: true, data: users });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy user theo ID (populate role)
export const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate("role");
        if (!user) {
            res.status(404).json({ success: false, message: "Không tìm thấy user" });
            return;
        }
        res.status(200).json({ success: true, data: user });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Cập nhật user
export const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true, runValidators: true }
        ).populate("role");
        if (!user) {
            res.status(404).json({ success: false, message: "Không tìm thấy user" });
            return;
        }
        res.status(200).json({ success: true, data: user });
    } catch (error: any) {
        if (error.code === 11000) {
            res.status(400).json({ success: false, message: "Username hoặc email đã tồn tại" });
            return;
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Xoá mềm user (set isDeleted = true)
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!user) {
            res.status(404).json({ success: false, message: "Không tìm thấy user" });
            return;
        }
        res.status(200).json({ success: true, message: "Xoá user thành công", data: user });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Enable user: POST /enable - truyền email và username, nếu đúng thì status = true
export const enableUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, username } = req.body;

        if (!email || !username) {
            res.status(400).json({ success: false, message: "Email và username là bắt buộc" });
            return;
        }

        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: true },
            { new: true }
        ).populate("role");

        if (!user) {
            res.status(404).json({ success: false, message: "Không tìm thấy user với email và username đã cung cấp" });
            return;
        }

        res.status(200).json({ success: true, message: "Enable user thành công", data: user });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Disable user: POST /disable - truyền email và username, nếu đúng thì status = false
export const disableUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, username } = req.body;

        if (!email || !username) {
            res.status(400).json({ success: false, message: "Email và username là bắt buộc" });
            return;
        }

        const user = await User.findOneAndUpdate(
            { email, username, isDeleted: false },
            { status: false },
            { new: true }
        ).populate("role");

        if (!user) {
            res.status(404).json({ success: false, message: "Không tìm thấy user với email và username đã cung cấp" });
            return;
        }

        res.status(200).json({ success: true, message: "Disable user thành công", data: user });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
