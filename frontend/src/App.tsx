import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useState } from "react";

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
          <Routes>
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </div>
      )}
    </>
  );
};

export default App;
