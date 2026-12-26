import axios from "axios"

const api = axios.create({
    baseURL:'http://localhost:3000',
    //baseURL:'https://ai-powered-interview-preparation-resume-bozi.onrender.com',
    withCredentials:true
})
export async function register({username,email,password}){
    try{
        const response = await api.post('/api/auth/register',{
            username,email,password
        }) 
        return response.data
    }
    catch(error){
        console.error('Registration failed:', error)
    }
} 

export async function login({email,password}){
    try{
        const response = await api.post('/api/auth/login',{
            email,password
        })
        return response.data
    }
    catch(error){
        console.error('Login failed:', error)
    }
}

export async function logout(){
    try{
        const response = await api.get('/api/auth/logout')
        return response.data
    }
    catch(error){
        console.error('Logout failed:', error)
    }
}

export async function getMe(){
    try{
        const response = await api.get('/api/auth/get-me')
        return response.data
    }
    catch(error){
        console.error('Failed to get current user:', error)
    }
}   


