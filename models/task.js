const mongoose = require('mongoose')

const taskSchema = mongoose.Schema({
    title : {
        type: String,
        required: true,
        trim: true
    },
    status:{
        type: String,
        enum: [`done`,`no-done`],
        default: 'no-done'
    }
},
{
    timestamps: true
}
)

const task = mongoose.model('Nhiem vu',taskSchema)

module.exports = task
