import {Navigate} from "react-router-dom"
import { useAuth } from "../context/AuthContext"


const ProtectedRoute = ({children}) => {

    const {token} = useAuth()
    if (token){
        return children
    }
    else{
        return <Navigate to="/login"/>
    }
}

export default ProtectedRoute