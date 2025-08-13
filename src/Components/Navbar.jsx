import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../Contexts/UserContext";
import defaultUserImage from "../assets/user-image.png"; // صورة افتراضية

export default function Navbar() {
  let { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function SignOut() {
    localStorage.removeItem("token"); 
    setUser(null); // تحديث الكونتكست
    navigate("/login");
  }

  return (
    <nav className="bg-white dark:bg-gray-500 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-2">
        <Link
          to={"/"}
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Route Academy
          </span>
        </Link>

        {user?.name ?  (
          <>
            <Link
              type="button"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              to={"/uploadPhoto"}
            >
              Upload Photo
            </Link>

            <div className="flex items-center gap-4">
              <img
                className="w-10 h-10 rounded-full"
                src={user.photo || defaultUserImage}
                alt="User"
              />
              <div className="font-medium dark:text-white">
                <div>{user.name}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={SignOut}
              className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Sign out
            </button>
          </>
        ) : (
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <Link
              to="/login"
              className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
