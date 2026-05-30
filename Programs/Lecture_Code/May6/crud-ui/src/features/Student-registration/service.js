import axios from "axios";

export function registerStudent(studentData){
    return axios.post("http://localhost:9000/students", studentData);
}