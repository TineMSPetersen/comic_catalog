import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";

const App = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  return (
    <Routes>
      <Route path="/login" element={<Login backendUrl={backendUrl} />} />
    </Routes>
  );
};

export default App;
