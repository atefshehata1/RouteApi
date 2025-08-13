import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './Layout/MainLayout'
import RegisterPage from './Pages/RegisterPage'
import LoginPage from './Pages/LoginPage'
import FeedPage from './Pages/FeedPage'
import PostDetailsPage from './Pages/PostDetailsPage'
import ProfilePage from './Pages/ProfilePage'
import Notfound from './Pages/Notfound'
import { Toaster } from 'react-hot-toast'
import UploadPhoto from './Pages/UploadPhoto'
import { UserContextProvider } from './Contexts/UserContext'
import ProtectedRoute from './Protected/ProtectedRoute'

function App() {
  
 let router = createHashRouter([
  {
    path:"", element: <MainLayout/> , children:[
      {index: true, element:<ProtectedRoute> <FeedPage/> </ProtectedRoute>  },
      {path:"register", element: <RegisterPage/> },
      {path:"login", element: <LoginPage/> },
      {path:"post-details/:id", element: <ProtectedRoute> <PostDetailsPage/> </ProtectedRoute>  },
      {path:"profile", element: <ProtectedRoute> <ProfilePage/>  </ProtectedRoute> },
      {path:"uploadPhoto", element: <ProtectedRoute> <UploadPhoto/> </ProtectedRoute> },
      {path:"*", element: <Notfound/>}
    ]
  }
])

  
  return (
    <>
   <UserContextProvider>

   
    <RouterProvider router={router}/>
    <Toaster/>

   </UserContextProvider>
    
    </>
  )
}

export default App
