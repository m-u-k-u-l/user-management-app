import React, { useEffect, useState } from 'react'
import { useUserContext } from '../context/UserContext'
import { Card, Col, Row, Container, Button , Form} from 'react-bootstrap'
import { Link } from 'react-router-dom';

const UserManagement = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [newUser, setNewUser] = useState({name: '', email: '', phone: ''})

    const {
        users,
        fetchUsers,
        loading,
        addUser,
        searchText,
        error
    } = useUserContext()

    useEffect(() => {
        fetchUsers();
    }, [])

    if (loading) {
        return <div>Loading users...</div>
    }

    const handleChnage = (e, ) =>{
        const {name, value} = e.target;
        setNewUser(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        addUser(newUser)
        setShowAddForm(false)
        setNewUser({name: '', email: '', phone: ''})
    }

    return (
        <Container fluid>
            <Row>
                <Col md={8}>
                {/* <input placeholder="search users" value={searchText} onChange={handleSearchChange} /> */}

                
                </Col>
            </Row>
            <Button variant='outline-primary' onClick={() => setShowAddForm(!showAddForm)}>{showAddForm ?  'Cancel' : 'Add User'}</Button>

            {showAddForm && (
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" value={newUser.name}>
                        <Form.Label>Name</Form.Label>
                        <Form.Control 
                        type="text" name='name' placeholder="Enter name" onChange={handleChnage}/>
                    </Form.Group>
                    <Form.Group className="mb-3" value={newUser}>
                        <Form.Label>Email address</Form.Label>
                        <Form.Control 
                        type="email" name='email' placeholder="Enter Email" onChange={handleChnage}/>
                    </Form.Group>
                    <Form.Group className="mb-3" value={newUser}>
                        <Form.Label>Phone</Form.Label>
                        <Form.Control 
                        type="text" name='phone' placeholder="Enter Phone no." onChange={handleChnage}/>
                    </Form.Group>
                    <Button variant="primary" type="submit">
                        Submit
                    </Button>
                </Form>
            )}

            
                    <br/>
                    <hr/>
                    <br/>

            <Card>
                <Card.Header>
                    <Card.Title>Users</Card.Title>
                </Card.Header>
                <Card.Body>
                    <Row >
                        {users.map((user) =>
                            <Col key={user.id} >
                                <Card className='h-100'>
                                    <Card.Body>
                                        <Card.Title>{user.name}</Card.Title>
                                        <Card.Subtitle className="mb-2 text-muted">{user.email}</Card.Subtitle>
                                        <Card.Subtitle className="mb-2 text-muted">{user.phone}</Card.Subtitle>
                                        <Link to={`/user/${user.id}`}>User Details</Link>
                                    </Card.Body>
                                </Card>
                                
                    <br/>
                    <hr/>
                    <br/>
                            </Col>
                            
                        )}
                    </Row>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default UserManagement