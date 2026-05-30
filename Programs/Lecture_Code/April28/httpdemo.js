const http = require("http");

const server = http.createServer((request, response)=>{
    var a = 10;
    var b = 10;
    var c = a+b;

    response.write(`sum of ${a} and ${b} is ${c}`);
    response.end();
}); 
//it will return the object reference of the newly created server
//ip: 127.0.0.1 or localhost

// server.listen(port-number);

server.listen(5000);

