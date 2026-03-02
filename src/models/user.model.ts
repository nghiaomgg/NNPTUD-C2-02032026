import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
    username: string;
    password: string;
    email: string;
    fullName: string;
    avatarUrl: string;
    status: boolean;
    role: Types.ObjectId;
    loginCount: number;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        username: {
            type: String,
            required: [true, "Username là bắt buộc"],
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password là bắt buộc"],
        },
        email: {
            type: String,
            required: [true, "Email là bắt buộc"],
            unique: true,
            trim: true,
            lowercase: true,
        },
        fullName: {
            type: String,
            default: "",
        },
        avatarUrl: {
            type: String,
            default: "https://i.sstatic.net/l60Hf.png",
        },
        status: {
            type: Boolean,
            default: false,
        },
        role: {
            type: Schema.Types.ObjectId,
            ref: "Role",
        },
        loginCount: {
            type: Number,
            default: 0,
            min: [0, "loginCount không được nhỏ hơn 0"],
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

export default mongoose.model<IUser>("User", UserSchema);
