const http=require('http')

//create a server 
const server=http.createServer((req,res) => {
console.log(req.url)
res.end('hello world')
}) //returns server ka instance 

server.listen(3000)