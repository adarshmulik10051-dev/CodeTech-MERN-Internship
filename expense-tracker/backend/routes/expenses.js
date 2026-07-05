const express = require("express");
const Expense = require("../models/Expense");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);

// @route   GET /api/expenses
// Supports optional query filters: ?category=&type=&startDate=&endDate=
router.get("/", async (req, res) => {
  const { category, type, startDate, endDate } = req.query;
  const filter = { user: req.user._id };

  if (category) filter.category = category;
  if (type) filter.type = type;
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  const expenses = await Expense.find(filter)
    .populate("category", "name color")
    .sort("-date");

  res.json(expenses);
});

// @route   GET /api/expenses/summary  -> dashboard data
router.get("/summary", async (req, res) => {
  const userId = req.user._id;

  const totals = await Expense.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);

  const byCategory = await Expense.aggregate([
    { $match: { user: userId, type: "expense" } },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
    {
      $lookup: {
        from: "categories",
        localField: "_id",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },
    {
      $project: {
        _id: 0,
        category: "$category.name",
        color: "$category.color",
        total: 1,
      },
    },
  ]);

  const income = totals.find((t) => t._id === "income")?.total || 0;
  const expense = totals.find((t) => t._id === "expense")?.total || 0;

  res.json({
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense,
    byCategory,
  });
});

// @route   POST /api/expenses
router.post("/", async (req, res) => {
  try {
    const { title, amount, type, category, date, notes } = req.body;

    if (!title || amount === undefined || !category) {
      return res.status(400).json({ message: "Title, amount and category are required" });
    }

    const expense = await Expense.create({
      title,
      amount,
      type,
      category,
      date,
      notes,
      user: req.user._id,
    });

    const populated = await expense.populate("category", "name color");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   PUT /api/expenses/:id
router.put("/:id", async (req, res) => {
  const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });
  if (!expense) return res.status(404).json({ message: "Expense not found" });

  const { title, amount, type, category, date, notes } = req.body;
  expense.title = title ?? expense.title;
  expense.amount = amount ?? expense.amount;
  expense.type = type ?? expense.type;
  expense.category = category ?? expense.category;
  expense.date = date ?? expense.date;
  expense.notes = notes ?? expense.notes;

  await expense.save();
  const populated = await expense.populate("category", "name color");
  res.json(populated);
});

// @route   DELETE /api/expenses/:id
router.delete("/:id", async (req, res) => {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!expense) return res.status(404).json({ message: "Expense not found" });

  res.json({ message: "Expense deleted" });
});

module.exports = router;
