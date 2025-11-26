const express = require("express");
const router = express.Router();
const controller = require("../controllers/commentController");

// SAFETY CHECK: all handlers must exist & be functions
router.get("/", controller.getAllComments);
router.post("/", controller.createComment);
router.put("/:id", controller.updateComment);
router.delete("/:id", controller.deleteComment);

module.exports = router;
