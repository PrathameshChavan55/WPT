import { createServer } from "http";

const server =createServer((req, res)=>{
    res.write("hello client");
    res.end();
});
server.listen(3400);