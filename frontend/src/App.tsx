import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import UserProfile from "./components/UserProfile";
import EditProfile from "./pages/EditProfile";

const App = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  return (
    <>
      {token === null || token === "" ? (
        <Login backendUrl={backendUrl} setToken={setToken} />
      ) : (
        <div>
          <div className="bg-gray-100 w-full h-screen px-10 py-5">
            <Navbar setToken={setToken} token={token} />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile/:username" element={<UserProfile backendUrl={backendUrl} />} />
              <Route path="/profile/editprofile" element={<EditProfile backendUrl={backendUrl} token={token} setToken={setToken} />} />
            </Routes>
          </div>
        </div>
      )}

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default App;
