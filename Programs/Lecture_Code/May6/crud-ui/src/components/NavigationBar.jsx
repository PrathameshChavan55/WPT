import { Container, Nav, Navbar } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { clearToken } from "../features/Login/TokenService";

const NavigationBar = () => {
  return (
    <Navbar expand="lg" className="bg-body-dark">
      <Container>
        <Navbar.Brand href="#home">Student Management App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to={"/home"}>
              <Nav.Link>Home</Nav.Link>
            </LinkContainer>

            <LinkContainer to={"/register"}>
              <Nav.Link>register</Nav.Link>
            </LinkContainer>

            <LinkContainer to={"/list"}>
              <Nav.Link>list</Nav.Link>
            </LinkContainer>
          </Nav>
          <Nav>
            <LinkContainer to={"/"}>
              <Nav.Link variant="outline-danger" onClick={clearToken}>Logout</Nav.Link>
            </LinkContainer>
            
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
