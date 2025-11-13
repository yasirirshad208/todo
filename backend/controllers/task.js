import Task from "../models/Task.js";
import ErrorHandler from "../utils/errorHandler.js";

export const createTask = async (req, res, next) => {
    try {
        const { title, description, dueDate } = req.body;

        const imagePath = req.file ? `/uploads/images/${req.file.filename}` : null;

        const task = await Task.create({
            title,
            description,
            dueDate,
            createdBy: req.user._id,
            image: imagePath,
        });

        res.status(201).json({
            success: true,
            task,
        });
    } catch (error) {
        next(new ErrorHandler(error.message, 500));
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const { title, description, dueDate, status } = req.body;

        const task = await Task.findById(req.params.id);
        if (!task) {
            return next(new ErrorHandler("Task not found", 404));
        }

        if (task.createdBy.toString() !== req.user._id.toString()) {
            return next(new ErrorHandler("Not authorized to update this task", 403));
        }

        // Update fields if provided
        if (title) task.title = title;
        if (description) task.description = description;
        if (dueDate) task.dueDate = dueDate;
        if (status) task.status = status;


        if (req.file) {
            task.image = `/uploads/images/${req.file.filename}`;
        }

        await task.save();

        res.status(200).json({
            success: true,
            task,
        });
    } catch (error) {
        next(new ErrorHandler(error.message, 500));
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;


        const task = await Task.findById(id);
        if (!task) {
            return next(new ErrorHandler("Task not found", 404));
        }


        if (task.createdBy.toString() !== req.user._id.toString()) {
            return next(new ErrorHandler("Not authorized to delete this task", 403));
        }

        await Task.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        next(new ErrorHandler(error.message, 500));
    }
};


export const getTasks = async (req, res, next) => {
  try {
    const { status, createdBy, startDate, endDate, search, sort, order, page = 1, limit = 10 } = req.query;

    const query = {};

    // Filter by status
    if (status) {
      query.status = { $in: status.split(",") }; // multiple allowed
    }

    // Filter by user
    if (createdBy) {
      query.createdBy = createdBy;
    }

    // Filter by dueDate range
    if (startDate || endDate) {
      query.dueDate = {};
      if (startDate) query.dueDate.$gte = new Date(startDate);
      if (endDate) query.dueDate.$lte = new Date(endDate);
    }

    // Text search (case-insensitive)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // Sorting (default: newest first)
    const sortOption = { [sort || "createdAt"]: order === "asc" ? 1 : -1 };

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const tasks = await Task.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    const total = await Task.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      tasks,
    });
  } catch (error) {
    next(new ErrorHandler(error.message, 500));
  }
};
