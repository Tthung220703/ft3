const { get } = require('mongoose')
const task = require('../models/task')

const getAllTask = async(req,res)=>{
    
    try {
        const taskList = await task.find().sort({createdAt: 'desc'})
    return res.status(201).json({
        message: 'lay du lieu thanh cong',
        data: taskList
    })
    } catch (error) {
        return res.status(404).json({
            message: 'loi server'
        })
    }
}

const createTask= async(req,res)=>{
    try {
        const {title} = req.body

        const addTask = new task({
            title
        })
       const newTask = await addTask.save()

        return res.status(201).json({
            message: 'luu thanh cong',
            data: newTask
        })
    } catch (error) {
        return res.status(404).json({
            message: 'loi server'
        })
    }
}

const updateTask = async(req,res)=>{
    try {
        const {id} = req.params

        const {title,status} = req.body

        const taskUpdate = await task.findByIdAndUpdate(id,{
title,status
        }, {
            new: true
        })

        return res.status(201).json({
            message:'update thanh cong',
            data: taskUpdate
        })
    } catch (error) {
                return res.status(404).json({
            message: 'loi server'
        })
    }
}

const deleteTask = async(req,res)=>{
    try {
        const {id} = req.params
        const taskDelete = await task.findByIdAndDelete(id)

        return res.status(201).json({
            message: 'xoa thanh cong'
        })
    
    } catch (error) {
                        return res.status(404).json({
            message: 'loi server'
        })
    }
}

module.exports = {getAllTask, createTask,updateTask,deleteTask}