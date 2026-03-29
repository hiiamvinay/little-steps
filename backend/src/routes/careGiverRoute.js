const express = require("express");
const careGiverController = require("../controllers/careGiverController");

const router = express.Router();

router.post("/add", careGiverController.addCaregiver);
router.get("/list", careGiverController.getCaregivers);
router.get("/:id", careGiverController.getCaregiverById);
router.delete("/:id", careGiverController.deleteCaregiver);

module.exports = router;
