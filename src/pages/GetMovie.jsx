import { useEffect, useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Card from 'react-bootstrap/Card';
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { useNavigate } from "react-router-dom";

let GetMovie=()=>{
    let [movie,setMovie]=useState([]);
    let [searchMovie,setSearchMovie]=useState([]);
    useEffect(()=>{
        fetch("https://api.themoviedb.org/3/trending/all/day?&api_key=43d06984af2fec79e1ef5baa3b7a851a&language=en-US")
        .then(res=>res.json()).then(data=>setMovie(data.results)).catch(err=>console.log(err))
    },[])
    console.log(movie);
    let [search,setSearch]=useState([]);
    let getMovie=()=>{
        fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=43d06984af2fec79e1ef5baa3b7a851a`)
        .then(res=>res.json()).then(data=>setSearchMovie(data.results));
    }
    let navigate=useNavigate();
    
    return (
        <>
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#">Navbar Scroll</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarscroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="me-auto my-2 my-lg-0" style={{maxHeight:"100px"}} navbarScroll>
                        <Nav.Link href="#action1">Home</Nav.Link>
                        <Nav.Link href="#action2">Link</Nav.Link>
                        <NavDropdown title="Link" id="navbarScrollinDropdown">
                            <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">Another action</NavDropdown.Item>
                            <NavDropdown.Divider/>
                            <NavDropdown.Item href="#action5">Something else here</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#" disabled>Link</Nav.Link>
                    </Nav>
                    <Form className="d-flex">
                        <Form.Control type="search" placeholder="Search" className="me-2" aria-label="Search" onChange={e=>setSearch(e.target.value)}/>
                        <Nav.Link href="#card_container">
                            <Button variant="outline-success" onClick={getMovie}>Search</Button>
                        </Nav.Link>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
        <Carousel>
                {movie.map(res=>(
                <div key={res.id}>
                    <img src={`https://image.tmdb.org/t/p/original/${res.backdrop_path}`} />
                    {/* <img src={`https://image.tmdb.org/t/p/w780/${res.backdrop_path}`} /> */}

                    <p className="legend">{res.overview}</p>
                </div>
            ))}
        </Carousel>
        <div className="d-flex flex-wrap gap-4 justify-content-center" id="card_container">
            {(searchMovie.length > 0 ? searchMovie : movie).map(res=>(
            <Card style={{ width: '18rem' }} key={res.id}>
                <Card.Img variant="top" src={`https://image.tmdb.org/t/p/w500/${res.backdrop_path}`} />
                <Card.Body>
                    <Card.Title>{res.title}</Card.Title>
                    <Card.Text>
                    {res.overview}
                    </Card.Text>
                    <Button variant="primary" onClick={()=>navigate("/movie",{state:res})}>More Details</Button>
                </Card.Body>
            </Card>
        ))}
        </div>
        </>
    )
}

export default GetMovie