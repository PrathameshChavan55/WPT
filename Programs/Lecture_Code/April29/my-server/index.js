import {createServer} from 'http';
import {sum, product} from './mymodel.js'

const server = createServer((request, response)=>{
    response.write("hello Wolrd");
    response.write("\nSum is: " +sum(5,6).toString());
    response.write(`\nProduct is ${product(4,18)}`);
    response.end();
})
server.listen(6700);