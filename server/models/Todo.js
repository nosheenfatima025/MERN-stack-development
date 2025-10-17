const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    discription: { type: String },
    completed: { type: Boolean, default: "false" },
    duedate: { type: Date }
}, { timestamps: true }
);

module.exports = mongoose.model("Todo", TodoSchema);