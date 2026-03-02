import { Request, Response } from "express";
import Role from "../models/role.model";

// Tạo role mới
export const createRole = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, description } = req.body;
        const role = new Role({ name, description });
        const savedRole = await role.save();
        res.status(201).json({ success: true, data: savedRole });
    } catch (error: any) {
        if (error.code === 11000) {
            res.status(400).json({ success: false, message: "Tên role đã tồn tại" });
            return;
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy tất cả roles (chỉ lấy chưa bị xoá)
export const getAllRoles = async (_req: Request, res: Response): Promise<void> => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.status(200).json({ success: true, data: roles });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy role theo ID
export const getRoleById = async (req: Request, res: Response): Promise<void> => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) {
            res.status(404).json({ success: false, message: "Không tìm thấy role" });
            return;
        }
        res.status(200).json({ success: true, data: role });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Cập nhật role
export const updateRole = async (req: Request, res: Response): Promise<void> => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true, runValidators: true }
        );
        if (!role) {
            res.status(404).json({ success: false, message: "Không tìm thấy role" });
            return;
        }
        res.status(200).json({ success: true, data: role });
    } catch (error: any) {
        if (error.code === 11000) {
            res.status(400).json({ success: false, message: "Tên role đã tồn tại" });
            return;
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Xoá mềm role (set isDeleted = true)
export const deleteRole = async (req: Request, res: Response): Promise<void> => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!role) {
            res.status(404).json({ success: false, message: "Không tìm thấy role" });
            return;
        }
        res.status(200).json({ success: true, message: "Xoá role thành công", data: role });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
