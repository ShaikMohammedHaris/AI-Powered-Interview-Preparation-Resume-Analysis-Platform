import {createContext,useEffect,useState} from 'react'
import { getMe } from './services/auth.api'
import {Navigate} from 'react-router'
export const AuthContext = createContext()
export const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true)
    useEffect(() => {
        async function getUser(){
            try{
                const data = await getMe()
                setUser(data.user)
                
            }
            catch{
               setUser(null)
            }
            finally{
                setLoading(false)
            }
        }
        getUser()   
    }, [])
    
    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContext.Provider>
    )
}