import { model, Schema } from "mongoose";

const studentSchema = new Schema({
    roll:Number,
    name:String,
    phone:{type:String, unique:true},
    marks:Number
});

export const Student = model("student", studentSchema);
//model("student", studentSchema, "students"); // to specify collection name
//model() function will create a collection and return a model class which we can use to 
// perform CRUD operations on the collection. The first argument is the name of the model, 
// the second argument is the schema, and the third argument is optional and specifies the 
// name of the collection in the database. If the third argument is not provided, Mongoose 
// will create a collection with the pluralized version of the model name 
// (e.g., "students" for "student").

// const student = new Student({
//     roll:1,
//     name:"John Doe",
//     phone:"1234567890",
//     marks:85
// });

