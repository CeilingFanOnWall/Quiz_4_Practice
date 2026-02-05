import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

function Header() {
return (
    <Navbar expand="lg" bg="dark" variant="primary" collapseOnSelect>
        <Container>
            <Nav>
                <LinkContainer to="/">
                    <Navbar.Brand href='/'className="my-brand">Foot Store</Navbar.Brand>
                </LinkContainer>
                <LinkContainer to="/cart">
                    <Nav.Link>Cart<i className='fas fa-shopping-cart'></i></Nav.Link>
                </LinkContainer>
                <LinkContainer to="/user">
                    <Nav.Link>User<i className='fas fa-user'></i></Nav.Link>
                </LinkContainer>
            </Nav>
        </Container>
      </Navbar>
  );
}

export default Header
