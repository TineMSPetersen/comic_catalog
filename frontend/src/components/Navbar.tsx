import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


type NavbarProbs = {
  token: string;
};

const Navbar: React.FC<NavbarProbs> = ({token}) => {
  const navigate = useNavigate();

  type TokenPayload = {
  userId: string;
  username: string;
};

  const decoded = jwtDecode<TokenPayload>(token);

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
        </div>
      )}
    </div>
  );
};

export default Navbar;
