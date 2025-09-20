const express = require("express");
const router = express.Router();
const {
  submitForm,
  getForms,
  deleteForm, // 👈 import new controller
} = require("../controllers/formController.js");

router.post("/", submitForm);     // client form submit karega
router.get("/", getForms);        // saare forms dekhne ke liye
router.delete("/:id", deleteForm); // 👈 delete route by ID

module.exports = router;
