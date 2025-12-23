const fs = require("fs");

//fs.writeFileSync('./test.txt','hey there');
//fs.writeFile('./test.txt','hey',(err)=>{});

//const result= fs.readFileSync("./contacts.txt","utf-8" );
//console.log(result);
//fs.appendFileSync("./text.txt",'heythere\n');
fs.cpSync("./test.txt","./copy.txt");


