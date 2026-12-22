const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    objectives: [{ type: String, trim: true }],
    content: {
      type: [mongoose.Schema.Types.Mixed],
      required: true,
      default: []
    },
    isEnriched: { type: Boolean, default: false },
    module: { type: mongoose.Schema.Types.ObjectId, ref: "Module" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);
