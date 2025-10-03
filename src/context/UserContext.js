import React, {createContext, useContext} from 'react'
import useUsers from '../hooks/useUsers';

const UserContext = createContext();

export const UserProvider = ({children}) => {
    const userState = useUsers();
    
    return (
        <UserContext.Provider value={userState}>
            {children}
        </UserContext.Provider>
    )

}

export const useUserContext = () => {
    const context = useContext(UserContext)
    if (!context) {
        throw new Error('useUserContext should be inside UserProvider')

    }
    return context;
} 

export default UserContext;