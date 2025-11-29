import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

const NavigationBar = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar bg="secondary" variant="dark" expand="lg" expanded={expanded}>
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={() => setExpanded(false)}>
          Online Banking
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(expanded ? false : true)}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home" onClick={() => setExpanded(false)}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/customer/register" onClick={() => setExpanded(false)}>
              Customer Register
            </Nav.Link>
            <Nav.Link as={Link} to="/customer/login" onClick={() => setExpanded(false)}>
              CustomerLogin
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/login" onClick={() => setExpanded(false)}>
              AdminLogin
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;

