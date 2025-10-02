import { Container, Nav, Navbar, NavbarBrand } from "react-bootstrap";

export const Header = () => {
  return (
    <header>
      <Navbar expand="lg" className="navbar-dark bg-dark">
        <Container fluid>
          <Navbar.Brand>
            React First Bootstrap
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Item>
              <Nav.Link>Uno</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link>Dos</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link>Tres</Nav.Link>
            </Nav.Item>
          </Nav>
        </Container>
      </Navbar>

    </header>
  );
}