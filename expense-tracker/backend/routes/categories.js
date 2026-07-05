const express = require("express");
const Category = require("../models/Category");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

// @route   GET /api/categories
router.get("/", async (req, res) => {
  const categories = await Category.find({ user: req.user._id }).sort("name");
  res.json(categories);
});

// @route   POST /api/categories
router.post("/", async (req, res) => {
  try {
    const { name, color } = req.body;
    if (!name) return res.status(400).json({ message: "Category name is required" });

    const category = await Category.create({ name, color, user: req.user._id });
    res.status(201).json(category);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Category already exists" });
    }
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/categories/:id
router.put("/:id", async (req, res) => {
  const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
  if (!category) return res.status(404).json({ message: "Category not found" });

  category.name = req.body.name ?? category.name;
  category.color = req.body.color ?? category.color;
  await category.save();

  res.json(category);
});

// @route   DELETE /api/categories/:id
router.delete("/:id", async (req, res) => {
  const category = await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!category) return res.status(404).json({ message: "Category not found" });

  res.json({ message: "Category deleted" });
});

module.exports = router;
