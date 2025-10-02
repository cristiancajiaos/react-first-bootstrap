import { Container } from "react-bootstrap"

const currentDate: Date = new Date();
const currentYear: number = currentDate.getFullYear();


export const Footer = () => {
  return (
    <footer className="text-light bg-dark">
      <Container fluid>
        <p>&#169; CCS, {currentYear}</p>
      </Container>
    </footer>
  );
}