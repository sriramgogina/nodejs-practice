const http = require("http");//to create http server

const myserver = http.createServer((req,res)=>{
    console.log("new req rec.");
    res.end("hello from server");
});//creates server
//(req,res)=>{}we need handler function to handle the incoming requests
myserver.listen(8000,()=> console.log("serer started"));//port to run server
// go to browser and say local host and port no
//but before this u need to start this package by np start so that pakage can talk to browser
// console.log("new req rec.");here we can do many things with req word like check headers and all other info which can be sent by user