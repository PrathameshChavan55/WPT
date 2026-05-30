import express from 'express';
import mongoose, { get } from 'mongoose';
import cors from 'cors';
import { getConnection } from './dbconfig.js';
import { Student } from './StudentModel.js';

const app = express();

app.use(cors());
app.use(express.json());
getConnection();

app.get("/", (req, res) => {
    res.send({message: "welcome"});
});

app.post("/students", async (req, res) => {
    try {
        // const student = new Student(req.body);
        // await student.save();
        // res.status(201).send(student);

        const {roll, name, phone, marks} = req.body;
        const s1 = new Student();
        s1.roll = roll;
        s1.name = name;
        s1.phone = phone;
        s1.marks = marks;
        const result = await s1.save();
        console.log(result);
        res.status(201).send(result);

    } catch (error) {
        res.status(
            400
        ).send({ message: "Something went wrong" });
    }       
});

app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (error) {
        res.status(400).send({ message: "Something went wrong" });
    }   
});

app.get("/students/:roll", async (req, res) => {
    try {
        const student = await Student.findOne({ roll: req.params.roll });
        if (!student) {
            return res.status(404).send({ message: "Student not found" });
        }
        res.send(student);
    } catch (error) {
        res.status(400).send({ message: "Something went wrong" });
    }
});


app.listen(3000);

