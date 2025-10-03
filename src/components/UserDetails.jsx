import React, {useEffect, useState} from 'react';
import { useUserContext } from '../context/UserContext';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

const UserDetails = () => {
    const {users} = useUserContext()

    const [userData, setUserData] = useState([]);

    const params = useParams()
    const user_id = params.id


    console.log('user_id----------', user_id)

    useEffect(()=>{

        const fetUserData = async () =>{

        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${user_id}`);
        const data = await res.json()

        console.log('data-----', data);
        setUserData(data);



        }
        fetUserData()
    },  [])

    return(
        <>
        <h3>User Details</h3>
        <p>Name : {userData.name}</p>
        <p>Email: {userData.email}</p>
        <p>Phone: {userData.phone}</p>
        <p>Website: {userData.website}</p>
        <p>Address: {userData.address && userData.address.city}</p>
        <Link to='/'>Back</Link> 
    </>
    )


}

export default UserDetails