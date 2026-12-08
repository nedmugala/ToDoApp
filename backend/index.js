require('dotenv').config()
const express = require('express')
const cors = require('cors')
const Note = require('./model/note')
const path =require('path')



const app = express()
app.use(cors())

app.use(express.json())
app.use(express.static('dist copy'))
//app.use(express.static(path.join(__dirname, '../frontend/dist')))


const idGenerator=()=>{
    let maxId = notes.length > 0? Math.max(...notes.map(n=>Number(n.id))) : 0
    return String(maxId+1) 
}

app.post('/api/notes', (request,response)=>{
    const body = request.body
    if(!body.content){
        return response.status(400).json({
            error:'Content Missing'
        })
    }
    
    const note = new Note({
        content : body.content,
        important : body.important || false
    })

    note.save().then(savedNote=>{
        console.log(savedNote)
        response.json(savedNote)

    })
   
    
})

app.get('/', (request, response)=> {
    response.send('<h1> Hello World! </h1> <a href="/api/notes">Go to Note list </a>')
})
app.get('/api/notes', (request, response)=>{
    Note.find({}).then(notes=>{
        response.json(notes)
    })
    
})
app.get('/api/notes/:id', (request, response, next)=>{
    const person ={content :"your note was not found"}
    const id = request.params.id
   Note.findById(id).then(note=>{
    if(note){
        response.json(note)            
    }
    else{
        response.status(404).end()
    }
   })
   .catch(err=>next(err))
})
/*app.put('/api/notes/important/:id',(request, response)=>{
    console.log(request.body)
    const id = request.params.id
    const note = notes.find(n=> n.id===id)
    note.important = request.body.important
    response.json(note)

}) */

app.delete('/api/notes/:id', (request, response,next)=> {
    const id = request.params.id
    Note.findByIdAndDelete(id).then(result=>{
        response.status(204).end()
})
.catch(err => next(err))
    
})
const handleError =(error, request, response, next)=>{
    console.error(error.name)
    if(error.name==='CastError'){
        return response.status(400).send({error:"malformated id"})
    }
    next()
}

app.use(handleError);
const PORT = process.env.PORT || 3000
app.listen(PORT)
console.log(`server running at port http://localhost:${PORT}`)
