const http = require("http");//to create http server
const fs= require("fs");
const url = require("url");

const myserver = http.createServer((req,res)=>{
      if (req.url === '/favicon.ico') {
    res.writeHead(204);
    return res.end();
  }
    const log= '${Date.now()}: ${req url} new req recieved\n';
    const myUrl = url.parse(req.url);
    Console.log(myUrl);
    fs.appendFile("log.txt",log,(err,data) =>{
    switch(req.url){
        case "/":
            res.end("homepage");
            case "/about":
               res.end("im sriram");
               break;
               default:
                res.end("404");
        }
    });
});
myserver.listen(8000,()=> console.log("serer started"));//port to run server
