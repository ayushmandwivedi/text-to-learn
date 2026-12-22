const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, default: "" },
    order: { type: Number, min: 0, default: 0 },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lesson" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Module", moduleSchema);
