const Task = require('../models/Task');

// @desc    Barcha tasklarni olish (pagination bilan)
// @route   GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = { user: req.user._id };
    if (req.query.status) filter.status = req.query.status;
    if (req.query.category) filter.category = req.query.category;

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .populate('category', 'name color')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Task.countDocuments(filter),
    ]);

    res.json({
      data: tasks,
      page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Bitta taskni olish
// @route   GET /api/tasks/:id
const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id }).populate(
      'category',
      'name color'
    );

    if (!task) {
      return res.status(404).json({ message: 'Task topilmadi' });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Yangi task yaratish
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, category } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Sarlavha kiritilishi shart' });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      category,
      user: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc    Taskni yangilash
// @route   PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task topilmadi' });
    }

    const fields = ['title', 'description', 'status', 'priority', 'dueDate', 'category'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) task[field] = req.body[field];
    });

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

// @desc    Taskni o'chirish
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task topilmadi' });
    }

    res.json({ message: 'Task muvaffaqiyatli o\'chirildi' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
