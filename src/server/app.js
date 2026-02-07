const express = require('express');
const serverRouter = express.Router();
const {
    getAllTasks,
    createTask,
    updateTask,
    checkTask,
    deleteTask,
    getTask
} = require('../controller/routeController.js');
const taskList = require('../db/database.js');


serverRouter.param('id', (req,res,next,id) => {
    const idNumber = Number(id);
    if (idNumber) {
        req.id = idNumber
        let requestedTask = taskList.find(obj => obj.id === req.id);
        req.taskId = taskList.findIndex((obj) => {
        return obj.id === req.id
        });
        req.task = requestedTask;
        next()
    } else {
        let err = new Error('Task does not exist! try again');
        err.status = 404;
        next(err);
    }
});


serverRouter.get('/task', getAllTasks);
serverRouter.get('/task/:id', getTask);
serverRouter.post('/task', createTask);
serverRouter.put('/task/update/:id', updateTask);
serverRouter.delete('/task/:id', deleteTask);
serverRouter.put('/task/:id', checkTask);


serverRouter.use((err,req,res,next) => {
    let status = err.status || 500;
    res.status(status).send(err.message);
});

module.exports = serverRouter;