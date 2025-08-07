import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../Utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        try {
            setLocalStorage()
            const {employees} = getLocalStorage()
            setUserData(employees)
        } catch (error) {
            console.error('Error loading user data:', error)
            setUserData([]) // Set empty array as fallback
        }
    }, [])
    
    return (
        <div>
            <AuthContext.Provider value={[userData, setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider