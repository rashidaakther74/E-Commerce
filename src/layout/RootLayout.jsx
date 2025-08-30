import { Outlet } from "react-router"
import Navbar from "../Component/shared/Navbar"
import Footer from "../Component/Footer"

const RootLayout = () => {
  return (
    <div className="bg-gray-300">
        <Outlet />
        <Footer />
  </div>
  )
}

export default RootLayout