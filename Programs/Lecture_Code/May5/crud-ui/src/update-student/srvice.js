import axios from "axios";

export function getStudentById(id){
    return axios.get(`http://localhost:9000/students/${id}`);
}

export function updateStudent(id, studentData){
    return axios.put(`http://localhost:9000/students/${id}`, studentData);
}