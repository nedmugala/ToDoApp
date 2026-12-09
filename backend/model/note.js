const mongoose = require('mongoose')
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"])
mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI


mongoose.connect(url,{family:4})
.then(result=>{
    console.log('connection successful')
})
.catch(err=>{
    console.log('error : ', err.message)
})

const noteSchema = new mongoose.Schema({
    content :{
        type: String,
        minLength :5,
        required :true
    },
    important : Boolean
})

noteSchema.set('toJSON',{
    transform : (document, requestedObj)=> {
        requestedObj.id = requestedObj._id
        delete requestedObj._id
        delete requestedObj.__v
    }
})

module.exports = mongoose.model('Note', noteSchema)
