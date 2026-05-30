import { useState } from "react";
import { Alert, Button, Container, Modal, Table } from "react-bootstrap";
import { fetchAllStudents, deleteStudentById } from "./Service";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const StudentList = () => {
  const [studentsList, setStudentsList] = useState([]);
  const [ShowModal, setShowModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const navigate = useNavigate(); // Hook to programmatically navigate



  const getStudents = async () => {
    try {
      const data = await fetchAllStudents();
      setStudentsList(data.data || []); // Ensure we set an empty array if data is undefined
    } catch (error) {
      console.log(error);
      setStudentsList([]);
    }
  };
  useEffect(() => {
    getStudents();
  }, []);

  const deleteStudent = async (id) => {
    try {
      await deleteStudentById(id);
      setShowModal(false);
      getStudents(); // Refresh the list after deletion

    } catch (error) {
      console.log(error);
    }
  };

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
          {studentsList.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.phone}</td>
              <td>{student.city}</td>
              <td>{student.marks}</td>
              <td>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    navigate(`/edit-student/${student.id}`);
                    }}
                >
                  Edit
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setShowModal(true);
                    setSelectedStudentId(student.id);
                  }}
                >
                  Delete
                </Button>
                {/* <button className="btn btn-primary btn-sm">Edit</button>
                <button className="btn btn-danger btn-sm ms-2">Delete</button> */}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={ShowModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to delete student ID: {selectedStudentId}?{" "}
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="success"
            onClick={() => {
              /* handle actual delete call here */
              setShowModal(false);
              deleteStudent(selectedStudentId);
            }}
          >
            Yes
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              /* handle actual delete call here */
              setShowModal(false);
            }}
          >
            No
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default StudentList;
