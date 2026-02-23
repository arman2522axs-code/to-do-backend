const Task = require('../models/taskModel');

exports.createTask = async (data) => {
    return await Task.create(data);
};

exports.getAllTasks = async () => {
    return await Task.find();
};

exports.getTaskById = async (id) => {
    return await Task.findById(id);
};

exports.updateTask = async (id, data) => {
    return await Task.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};
