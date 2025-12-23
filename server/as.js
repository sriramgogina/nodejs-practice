const http= require("http");
     const fs = require("fs");
const myserver =http.createServer((req,res)=>{
    const log= '${Date.now()}:new req recieved\n';
    fs.appendFile("log.txt",log,(err,data) =>{
        res.end("hello fro server again");
    });
});
myserver.listen(8000,()=> console.log("serer started"));//port to run server
           