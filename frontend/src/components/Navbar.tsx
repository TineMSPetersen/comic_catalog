import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between mb-10">
      <section onClick={() => navigate('/')} className="flex gap-2 items-center cursor-pointer">
        <img src={assets.book} width={35} />
        <h1 className="text-xl">Comic Catalog</h1>
      </section>
      <div className="flex gap-5">
        <img
          onClick={() => navigate("/profile")}
          className="cursor-pointer"
          src={assets.user}
          alt="user icon"
          width={35}
        />
        <section className="flex justify-center items-center gap-2 bg-white outline-1 outline-black rounded-2xl px-4 py-2 cursor-pointer">
          <img src={assets.star} alt="" /> <p>Favorites</p>
        </section>
      </div>
    </div>
  );
};

export default Navbar;
