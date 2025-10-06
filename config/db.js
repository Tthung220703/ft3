const mongoose = require('mongoose')

const dotenv = require('dotenv')
dotenv.config()

const db_url = process.env.MONGOOSE_URL



const mongooseCn = async ()=>{
    mongoose.connect(db_url)
.then(()=>{
    console.log('ket noi thanh cong')
})
.catch((e)=>{
    console.error('loi',e)
})
}

module.exports= mongooseCn