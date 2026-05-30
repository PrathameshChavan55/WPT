const fs = require("fs");

// fs.readFile(file-Path, callback);

//async
fs.readFile("myfile.txt", (error, data)=>{
    if(error){
        console.log("error in reading file");
        console.log(error);
        
    }else{
        console.log(data); 
    }
});

console.log("after Read File");

//sync
// try {
//     const data = fs.readFileSync("myfile.txt"); 
//     console.log(data.toString()); // Note the capital 'S'
// } catch (error) {
//     console.log("Error reading file:", error.message);
// }

//async
fs.writeFile("newfilw.txt", "this is dummy content",()=>{
    console.log("After completeing write opertion");
})
console.log("after write file");

//sync
// fs.writeFileSync("newfilw.txt", "this is dummy content"); 
// console.log("After completing write operation");
// console.log("after write file"); 

