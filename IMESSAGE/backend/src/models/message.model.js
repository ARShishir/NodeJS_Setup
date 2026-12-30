import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        senderId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },
        receiverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },
        text: {
            type: String,
            },
        video: {
            type: String
        },
    },
    {
        timestamps: true // CreateAt, UpdatedAt
    }
);

const Messages = mongoose.model("Messages", messageSchema);

export default Messages;