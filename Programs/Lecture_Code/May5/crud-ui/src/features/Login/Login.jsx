import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginValidationSchema } from "./ValidationSchema";
import { loginUser } from "./server";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginValidationSchema),
  });

//   const onSubmit = async (data) => {
//     console.log(data);
//     const credentials = {
//       phone: data.phone,
//       password: data.password,
//     };
//     // make api call to login the user
//     const response =await loginUser(credentials);
//     console.log(response);
//   };

const onSubmit = async (data) => {
  try {
    const credentials = {
      phone: data.phone,
      password: data.password,
    };

    console.log("Sending:", credentials);

    const response = await loginUser(credentials);

    console.log("Success:", response.data);

  } catch (error) {
    console.log("Full Error:", error);

    if (error.response) {
      console.log("Backend Error:", error.response.data);
      console.log("Status:", error.response.status);
    } else {
      console.log("Network Error:", error.message);
    }
  }
};

  return (
    <Container>
      <Alert>Login</Alert>

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter phone number"
                {...register("phone")}
                isInvalid={!!errors.phone}
              />
              <Form.Control.Feedback type="invalid">
                {errors.phone?.message}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                {...register("password")}
                isInvalid={!!errors.password}
              />
              <Form.Control.Feedback type="invalid">
                {errors.password?.message}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Button variant="primary" type="submit">
          Login
        </Button>
      </Form>
    </Container>
  );
};

export default Login;