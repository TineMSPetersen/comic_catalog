import { assets } from "../assets/assets";
import { comics } from "../assets/data";

const UserProfile = () => {
  const thisUser = true;

  const statusConfig = {
    Complete: {
      bg: "bg-green-300",
      outline: "outline-green-950",
      text: "text-green-950",
      icon: assets.openBook,
    },
    Reading: {
      bg: "bg-blue-300",
      outline: "outline-blue-950",
      text: "text-blue-950",
      icon: assets.book,
    },
    Paused: {
      bg: "bg-yellow-300",
      outline: "outline-yellow-950",
      text: "text-yellow-950",
      icon: assets.pause,
    },
    Later: {
      bg: "bg-purple-300",
      outline: "outline-purple-950",
      text: "text-purple-950",
      icon: assets.clock,
    },
  };

  return (
    <main className="pb-5">
      <section className="flex justify-between bg-gray-300 rounded-3xl py-5 px-10 outline-1 outline-black mb-5">
        <div className="flex items-center gap-5">
          <img
            className="w-20 h-20 rounded-full outline-black outline-1"
            src="https://images.pexels.com/photos/35594093/pexels-photo-35594093.jpeg"
          />
          <h2 className="text-3xl">@Username</h2>
        </div>

        {thisUser ? (
          <p className="underline cursor-pointer">Edit Profile</p>
        ) : (
          <div></div>
        )}
      </section>
      <section className="">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl">@Username's Comics</h3>
          <form className="flex gap-5" action="">
            <label className="" htmlFor="filter">Filter:</label>
            <select id="filter" name="filter">
              <option value="all">All</option>
              <option value="reading">Reading</option>
              <option value="complete">Complete</option>
              <option value="later">Later</option>
              <option value="on hold">On hold</option>
            </select>
          </form>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {comics.map((item, index) => {
            const status = statusConfig[item.status];

            return (
              <div className="" key={index}>
                <img
                  className=""
                  src={item.picture}
                  alt={`Cover of ${item.title}`}
                />
                <div className="py-3 px-4 flex item-center justify-between bg-gray-300">
                  <p className="text-md lg:text-xl">{item.title}</p>
                  <section
                    className={`flex py-1 px-2 rounded-xl gap-2 items-center outline-1 
                    ${status.bg} ${status.outline} ${status.text}`}
                  >
                    <img src={status.icon} width={20} />
                    <p>{item.status}</p>
                  </section>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default UserProfile;
