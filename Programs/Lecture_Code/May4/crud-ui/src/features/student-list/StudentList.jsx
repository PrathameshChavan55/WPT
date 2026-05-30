import { useState } from "react";
import { Alert, Container, Table } from "react-bootstrap"
import { fetchAllStudents } from "./Service";
import { useEffect } from "react";


const StudentList = () => {
    const [studentsList, setStudentsList] = useState([]);
    const getStudents = async ()=>{
        try {
            const data = await fetchAllStudents();
            setStudentsList(data || []); // Ensure we set an empty array if data is undefined
        } catch (error) {
            console.log(error);
            setStudentsList([]);
        }
    }
    useEffect(()=>{
        getStudents();
    },[]);

  return (
        <Container className="mt-4">
            <Alert variant="success">List of Students</Alert>
            <Table>
                <thead>
                    <tr>
                        <td>Id</td>
                        <td>Name</td>
                        <td>Phone</td>
                        <td>City</td>
                        <td>Marks</td>
                        <td>Actiion</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        studentsList.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.phone}</td>
                                <td>{student.city}</td>
                                <td>{student.marks}</td>
                                <td>
                                    <button className="btn btn-primary btn-sm">Edit</button>
                                    <button className="btn btn-danger btn-sm ms-2">Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </Table>
        </Container>
    )
}

export default StudentList
