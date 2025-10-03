import { useState, useCallback } from 'react';

const useUsers = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchText, setSearchText] = useState('')

    const [error, setError] = useState('')
    const usersPerPage = 5;

    const fetchUsers = useCallback(async () => {
        setLoading(true)

        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error('failed to fetch users');
        }

        const data = await response.json()
        console.log(data)
        setUsers(data)
        setLoading(false)
    })

    const addUser = (userData) => {
        const newUser = {
            ...userData,
            id: Date.now(),
            company: { name: 'New COmpnay' },
            address: {
                street: 'new street',
                suite: "Apt. 556",
                city: "Gwenborough",
                zipcode: "92998-3874",
                geo: {
                    "lat": "-37.3159",
                    "lng": "81.1496"
                }
            },
        username: userData.name.split(' ').join('_'),
        website: 'test.com'
        }

        setUsers(prevUsers => [newUser, ...prevUsers])
    }

    // const updateSearchText = () => {
    //     setSearchText
    // }

    return {
        error,
        users,
        loading,
        searchText,
        fetchUsers,
        addUser
    }
}

export default useUsers