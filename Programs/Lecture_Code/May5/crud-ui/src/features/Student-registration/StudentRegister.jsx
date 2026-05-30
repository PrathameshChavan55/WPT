
import { useState } from "react"
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap"
import { registerStudent } from "./service";
import { toast } from "react-toastify";



const StudentRegister = () => {
  const [formData, setFormData] = useState({name:"", phone:"",city:"",marks:""});
  // const handleNameChange = (event) =>{
  //   console.log(event.target.value);
  //   setFormData({...formData, name:event.target.value})
  // }
  // const handlePhoneChange = (event) =>{
  //   setFormData({...formData, phone:event.target.value})
  // }
  // const handleCityChange = (event) =>{
  //   setFormData({...formData, city:event.target.value})
  // }
  // const handleMarkChange = (event) =>{
  //   setFormData({...formData, mark:event.target.value})
  // }

  const handleChange = (event) =>{
    setFormData({...formData, [event.target.name]: event.target.value  })
  }

  const handleSubmit = async (event) =>{
    try {
        // make api call to save the data
        event.preventDefault();
        console.log(formData);
        await registerStudent(formData);
        toast.success("Student registered successfully")
    } catch (error) {
        toast.error("Failed to register student");
        console.log(error);
    }
        
   
    
  }

  return (
    
    <Container>
        <Alert>Student Register</Alert>
        <Form onSubmit={handleSubmit}>
            <Row>
                <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" name="name" placeholder="Enter name" onChange={handleChange}/>
                    </Form.Group>
                </Col>
               
                <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="text" name="phone" placeholder="Enter phone number" onChange={handleChange}/>
                    </Form.Group>
                </Col>
                 <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicCity">
                        <Form.Label>City</Form.Label>
                        <Form.Control type="text" name="city" placeholder="Enter city" onChange={handleChange}/>
                    </Form.Group>
                </Col>
                 <Col md={4}>
                    <Form.Group className="mb-3" controlId="formBasicMarks">
                        <Form.Label>Marks</Form.Label>
                        <Form.Control type="number" name="marks" placeholder="Enter Marks" onChange={handleChange}/>
                    </Form.Group>
                </Col>
            </Row>
             <Button variant="primary" type="submit">Submit form</Button>
        </Form>
        
    </Container>
  )
}

export default StudentRegister
