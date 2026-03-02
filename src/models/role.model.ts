import mongoose, { Schema, Document } from "mongoose";

export interface IRole extends Document {
    name: string;
    description: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const RoleSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, "Tên role là bắt buộc"],
            unique: true,
            trim: true,
        },
        description: {
            type: String,
            default: "",
        },
        isDeleted: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IRole>("Role", RoleSchema);
