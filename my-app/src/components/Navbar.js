import React from 'react';
import { Navbar as BSNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';

function Navbar({ user, onLogout }) {
  return (
    <BSNavbar collapseOnSelect expand="lg"  variant="light"  style={{ backgroundColor: "#e4c918e9" }}>
      <Container>
        <BSNavbar.Brand href="#home" className="d-flex flex-column text-center mx-auto text-black">
  <div>Façonnage d'Armatures</div>
  <div>بيع جميع أنواع الحديد الجاهز للبناء</div>
  <div>أفضل الأسعار بالجملة - السرعة و الإتقان</div>
</BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="responsive-navbar-nav" />
        <BSNavbar.Collapse id="responsive-navbar-nav">
         
          <Nav  className="me-auto">
            <NavDropdown title={user} id="collapsible-nav-dropdown">
              <NavDropdown.Item onClick={onLogout}>Déconnexion</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;