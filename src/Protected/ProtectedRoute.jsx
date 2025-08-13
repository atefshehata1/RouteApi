import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute(props) {
    if(localStorage.getItem("token")){
        return props.children
    }else{
        return <Navigate to='/login' />
    }
}


// export default function ProtectedRoute({ children }) {
//   console.log("ProtectedRoute Debug Mode: Allowing access to all routes");
//   return children;
// }
