const express = require('express')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 5000

app.use(express.json())

app.get('/', (req,res) => res.send('Hello World! we are doing CRUD operations on BOX'))


//create array
const books = [{
    id:1,
    title: 'NodeJS with B51',
    author: 'Wisdom Sprouts',
    price:3450000,
    gen:'V1.1'
}]

//simple url 
//http://localhost:7777/getAllBooks
app.get('/getAllBooks', (req,res) =>{
    res.status(200).send({books:books})
})

//created url for ID
//http://localhost:7777/getBookById/145
app.get('/getBookById/:ID', (req,res) => {
    console.log(req.params.ID)
    const ID = req.params.ID;
    const index = books.findIndex((b) => b.id == ID)

    if(index == -1){
        res.status(400).send({msg:"Book not found", success:false})
    }else{

        const book = books.find((b) => b.id == ID)
        res.status(200).send({book:book, status:true})
    }
})

//created url to add new books
//http://localhost:7777/createBook
app.post('/createBook', (req,res) => {
    console.log(req.body)
    newBook = {
        id:Date.now(),
        title:req.body.title,
        author:req.body.author,
        price:req.body.price,
        gen:req.body.gen,
    }
    books.push(newBook)
    res.status(200).send({msg: 'book added successfully'})
})

//created url to delete books by using ID
//http://localhost:7777/deleteBook/23324
app.delete('/deleteBook/:ID', (req,res) => {
    const ID =req.params.ID
    const index = books.findIndex((b) => b.id == ID)

    if(index == -1){
        res.status(400).send({msg:"Book not found", sucess:false})
    }else{
        books.splice(index, 1)
        res.status(200).send({msg:'book deleted sucessfully'})
    }
})

//created url to update books by using ID
//http://localhost:7777/updateBook/23324
app.put('/updateBook/:ID', (req,res) => {
    ID = req.params.ID
    const index = books.findIndex((b) => b.id == ID)

    if(index == -1){
        res.status(400).send({msg:"Book not found", sucess:false})
    }else{
        books[index].price = req.body.price || books[index].price
        books[index].title = req.body.title || books[index].title
        books[index].author = req.body.author || books[index].author
        books[index].gen = req.body.gen || books[index].gen
        res.status(200).send({msg:"book updated successfully"})
    }
})


app.listen(port, () => 
    console.log(`Example app listening on port ${port}!`)
)