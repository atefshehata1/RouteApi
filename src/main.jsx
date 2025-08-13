import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import '../node_modules/@fortawesome/fontawesome-free/css/all.min.css'
import { HeroUIProvider } from '@heroui/react'
// import AuthContextProvider from './Contexts/AuthorContext.jsx'
import 'flowbite';
import 'flowbite/dist/flowbite.min.css';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      {/* <AuthContextProvider> */}
    
      <App />
     
      {/* </AuthContextProvider> */}
    </HeroUIProvider>
  </StrictMode>,
)
