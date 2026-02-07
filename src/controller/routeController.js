const taskList = require('../db/database.js');



/*
    -Data: 
     1> task: text (obj = string, uncheck/checked, id)


    -GET /task: returns a list of all tasks
    -POST /task: create a new task
    -PUT /task/:id : update individual task
    -DELETE /task/:id : delete individual task
    -PUT /task/:id/checked : check/uncheck individual task
*/ 
let tasklistId = 5


const getAllTasks = (req,res,next) => {
    res.json(taskList);
};

const getTask = (req,res,next) => {
    res.json(req.task);
}

const createTask = (req,res,next) => {
    const { text } = req.body;
    if (text) {
        let newTask = {
            id: tasklistId++,
            text: text,
            completed: false
        };
        taskList.push(newTask);
        res.status(201).json(newTask)
    } else {
        let err = new Error('please type in task before submitting');
        err.status = 400;
        next(err);
    }
};

const updateTask = (req,res,next) => {
    let { text } = req.body
    if(text) {
        req.task.text = text;
        res.status(200).json(req.task);
    } else {
        let err = new Error( 'please add change to the task');
        err.status = 400;
        next(err);
    }
};

const checkTask = (req,res,next) => {
    req.task.completed = !req.task.completed
    res.json(req.task);
};

const deleteTask = (req,res,next) => {
    const findIndex = req.taskId
    if (findIndex !== -1) {
        taskList.splice(findIndex, 1);
        res.status(204).send()
    } else {
        let err = new Error('Task does not exist');
        err.status = 404;
        next(err);
    }
}

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    checkTask,
    deleteTask,
    getTask
}