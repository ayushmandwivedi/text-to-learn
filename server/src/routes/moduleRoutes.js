const express = require("express");

const {
  listModules,
  createModule,
  getModule,
  updateModule,
  deleteModule
} = require("../controllers/moduleController");
const { validateObjectId } = require("../middlewares/validateObjectId");
const { verifyAccessToken, attachUser } = require("../middlewares/auth0");

const router = express.Router();

router.get("/course/:courseId", validateObjectId, listModules);
router.post("/", verifyAccessToken, attachUser, createModule);
router.get("/:id", validateObjectId, getModule);
router.patch("/:id", verifyAccessToken, attachUser, validateObjectId, updateModule);
router.delete("/:id", verifyAccessToken, attachUser, validateObjectId, deleteModule);

module.exports = router;
