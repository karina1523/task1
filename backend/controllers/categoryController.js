const Category = require('../models/Category');

// @desc    Barcha kategoriyalarni olish
// @route   GET /api/categories
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// @desc    Yangi kategoriya yaratish
// @route   POST /api/categories
const createCategory = async (req, res, next) => {
  try {
    const { name, color } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Kategoriya nomi kiritilishi shart' });
    }

    const category = await Category.create({ name, color, user: req.user._id });
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

// @desc    Kategoriyani yangilash
// @route   PUT /api/categories/:id
const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
    if (!category) {
      return res.status(404).json({ message: 'Kategoriya topilmadi' });
    }

    if (req.body.name !== undefined) category.name = req.body.name;
    if (req.body.color !== undefined) category.color = req.body.color;

    const updated = await category.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Kategoriyani o'chirish
// @route   DELETE /api/categories/:id
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!category) {
      return res.status(404).json({ message: 'Kategoriya topilmadi' });
    }
    res.json({ message: 'Kategoriya o\'chirildi' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
