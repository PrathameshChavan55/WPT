
import { useEffect, useState } from "react"
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap"
// import { getStudentById } from "./srvice";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { getStudentById, updateStudent } from "./srvice";



const UpdateStudent = () => {

    const { id } = useParams(); // Hook to access URL parameters

  const [formData, setFormData] = useState({name:"", phone:"",city:"",marks:""});
 

  const getStudentData = async () => {
    try {
        const response = await getStudentById(id);
        const studentData = response.data;
        setFormData({
            name: studentData.name,
            phone: studentData.phone,
            city: studentData.city,
            marks: studentData.marks
        });
        toast.success("Student data fetched successfully");
    } catch (error) {
        toast.error("Failed to fetch student data");
        console.log(error);
    }
  }

    useEffect(() => {
        getStudentData();
    }, [id]);



  const handleChange = (event) =>{
    setFormData({...formData, [event.target.name]: event.target.value  })
  }

  

  const handleUpdate = async (event) =>{
    try {
        // make api call to save the data
        event.preventDefault();
        console.log(formData);
        const response = await updateStudent(id, formData);
        toast.success("Student updated successfully"+response.data);
    } catch (error) {
        toast.error("Failed to update student");
        console.log(error);
    }
        
   
    
  }

  return (
    
    <Container>
        <Alert>Update Student</Alert>
        <Form onSubmit={handleUpdate}>
            <Row>
                <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" name="name" value={formData.name} placeholder="Enter name" onChange={handleChange}/>
                    </Form.Group>
                </Col>
               
                <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="text" name="phone" value={formData.phone} placeholder="Enter phone number" onChange={handleChange}/>
                    </Form.Group>
                </Col>
                 <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicCity">
                        <Form.Label>City</Form.Label>
                        <Form.Control type="text" name="city" value={formData.city} placeholder="Enter city" onChange={handleChange}/>
                    </Form.Group>
                </Col>
                 <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicMarks">
                        <Form.Label>Marks</Form.Label>
                        <Form.Control type="number" name="marks" value={formData.marks} placeholder="Enter Marks" onChange={handleChange}/>
                    </Form.Group>
                </Col>
            </Row>
             <Button variant="primary" type="submit">Update form</Button>
        </Form>
        
    </Container>
  )
}

export default UpdateStudent
