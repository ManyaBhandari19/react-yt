const express =require('express');//to create server

const index = express();//storing here

index.set('view engine','ejs')
index.get('/',(req,res)=>{
req.render("hello world")
})
index.get('/aboutme',(req,res)=>{
    res.send("i am manya")
})
index.listen(3000)
