import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

type NavbarProbs = {
  token: string;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
};

const Navbar: React.FC<NavbarProbs> = ({ token, setToken }) => {
  const navigate = useNavigate();

  type TokenPayload = {
    userId: string;
    username: string;
  };

  const decoded = jwtDecode<TokenPayload>(token);

  const logoutUser = async () => {
    setToken("");
    localStorage.removeItem("token")
    window.location.reload();
  }

  return (
    <div className="flex justify-between mb-10">
      <section
        onClick={() => navigate("/")}
        className="flex gap-2 items-center cursor-pointer"
      >
        <img src={assets.book} width={35} />
        <h1 className="text-xl">Comic Catalog</h1>
      </section>

      {token === "" || !token ? (
        <button className="bg-white outline-1 outline-black rounded-2xl px-4 py-2 cursor-pointer">
          Login
        </button>
      ) : (
        <div className="flex gap-5">
          <img
            onClick={() => navigate(`/profile/${decoded.username}`)}
            className="cursor-pointer"
            src={assets.user}
            alt="user icon"
            width={35}
          />
          <section className="flex justify-center items-center gap-2 bg-white outline-1 outline-black rounded-2xl px-4 py-2 cursor-pointer">
            <img src={assets.star} alt="" /> <p>Favorites</p>
          </section>

          <img onClick={() => logoutUser()}
            className="cursor-pointer" width={35} src={assets.logout} alt="logout" />
        </div>
      )}
    </div>
  );
};

export default Navbar;
