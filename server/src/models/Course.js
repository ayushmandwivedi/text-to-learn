const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, default: "" },
    creator: { type: String, required: true, trim: true },
    modules: [{ type: mongoose.Schema.Types.ObjectId, ref: "Module" }],
    tags: [{ type: String, trim: true }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
