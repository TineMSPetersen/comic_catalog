import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

interface LoginProps {
  backendUrl: string;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
}

const Login: React.FC<LoginProps> = ({ backendUrl, setToken }) => {
  const [currentState, setCurrentState] = useState("Register");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (currentState === "Register") {
        const response = await axios.post(backendUrl + "/api/user/register", {
          username,
          email: email.toLowerCase(),
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          toast.success("User created!")
        } else {
          console.log(response.data.message);
          toast.error(response.data.message)
        }
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          console.log(response.data.message);
          toast.error(response.data.message)
        }
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full">
      <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md">
        <h1 className="text-2xl font-bold mb-4">{currentState}</h1>

        <form onSubmit={onSubmitHandler}>
          {currentState === "Register" ? (
            <div className="mb-3 min-w-72">
              <p className="text-sm font-medium text-gray-700 mb-2">Username</p>
              <input
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none"
                type="text"
                placeholder="Pick a username"
                required
              />
            </div>
          ) : (
            ""
          )}
          <div className="mb-3 min-w-72">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Email address
            </p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none"
              type="email"
              placeholder="Your email address"
              required
            />
          </div>
          <div className="mb-3 min-w-72">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Set Password
            </p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none"
              type="password"
              placeholder="Your password"
              required
            />
          </div>
          <button
            className="mt-2 w-full py-2 px-4 rounded-md text-white bg-black cursor-pointer"
            type="submit"
          >
            {currentState}
          </button>
          <p
            onClick={() =>
              setCurrentState((prev) =>
                prev === "Register" ? "Login" : "Register",
              )
            }
            className="underline text-gray-500 cursor-pointer"
          >
            Already have an account? Login here
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
