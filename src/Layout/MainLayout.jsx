import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar'


export default function MainLayout() {
  return (<>

            <Navbar/>
            <div className='container bg-gray-600'>
            <Outlet/>
            </div>

  </>
    )
}
