const ClientForm = require("../models/ClientForm");

// @desc    Submit form
// @route   POST /api/form
exports.submitForm = async (req, res) => {
  try {
    const { name, email, phone, projectType, details, budget } = req.body;

    if (!name || !email || !projectType) {
      return res.status(400).json({ error: "Please fill all required fields" });
    }

    const form = new ClientForm({ name, email, phone, projectType, details, budget });
    await form.save();

    res.status(201).json({ message: "Form submitted successfully", form });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get all submitted forms
// @route   GET /api/form
exports.getForms = async (req, res) => {
  try {
    const forms = await ClientForm.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Delete a form by ID
// @route   DELETE /api/form/:id
exports.deleteForm = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await ClientForm.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Form not found" });
    }

    res.json({ message: "Form deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
