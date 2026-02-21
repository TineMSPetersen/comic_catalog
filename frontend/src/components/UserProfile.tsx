import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type UserProfileProps = {
  backendUrl: string;
};

type UserComic = {
  comic_id: string;
  status: "complete" | "reading" | "paused" | "later";
  chosenChapters: number;
};

type User = {
  username: string;
  avatar: string;
  comics: UserComic[];
};

type Comic = {
  _id: string;
  title: string;
  picture: string;
};

const UserProfile: React.FC<UserProfileProps> = ({ backendUrl }) => {
  const { username } = useParams();
  const [userData, setUserData] = useState<User | null>(null);
  const [userComics, setUserComics] = useState<Comic[]>([]);
  const [comicFilter, setComicFilter] = useState("all");

  const navigate = useNavigate();

  const fetchUserData = async () => {
    try {
      const response = await axios.post(`${backendUrl}/api/user/getuserdata`, {
        username,
      });

      if (response.data.success) {
        setUserData(response.data.userData);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message);
      console.error(error);
    }
  };

  const fetchUserComics = async () => {
    try {
      if (!userData || !userData.comics) return;

      const comicIds = userData.comics.map((comic: any) => comic.comic_id);

      const response = await axios.post(`${backendUrl}/api/comic/getmultiple`, {
        comicIds,
      });

      if (response.data.success) {
        setUserComics(response.data.comicsData);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message);
      console.error(error);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setComicFilter(e.target.value);
  };

  const filteredComics = userComics.filter((comic) => {
    if (!userData) return false;

    const userComic = userData.comics.find((c) => c.comic_id === comic._id);

    if (!userComic) return false;

    if (comicFilter === "all") return true;

    return userComic.status === comicFilter;
  });



  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (userData) {
      fetchUserComics();
    }
  }, [userData]);

  const thisUser = true;

  const statusConfig = {
    complete: {
      text: "Complete",
      bg: "bg-green-300",
      outline: "outline-green-950",
      color: "text-green-950",
      icon: assets.openBook,
    },
    reading: {
      text: "Reading",
      bg: "bg-blue-300",
      outline: "outline-blue-950",
      color: "text-blue-950",
      icon: assets.book,
    },
    paused: {
      text: "Paused",
      bg: "bg-yellow-300",
      outline: "outline-yellow-950",
      color: "text-yellow-950",
      icon: assets.pause,
    },
    later: {
      text: "Later",
      bg: "bg-purple-300",
      outline: "outline-purple-950",
      color: "text-purple-950",
      icon: assets.clock,
    },
  };

  return (
    <main className="pb-5">
      <section className="flex justify-between bg-gray-300 rounded-3xl py-5 px-10 outline-1 outline-black mb-5">
        <div className="flex items-center gap-5">
          <img
            className="w-20 h-20 rounded-full outline-black outline-1"
            src={userData?.avatar}
          />
          <div>
            
          </div>
          <h2 className="text-3xl">@{userData?.username}</h2>
        </div>

        {thisUser ? (
          <p onClick={() => navigate('/profile/editprofile')} className="underline cursor-pointer">Edit Profile</p>
        ) : (
          <div></div>
        )}
      </section>
      <section className="">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl">@{userData?.username}'s Comics</h3>
          <form className="flex gap-5" action="">
            <label className="" htmlFor="filter">
              Filter:
            </label>
            <select
              id="filter"
              name="filter"
              value={comicFilter}
              onChange={handleFilterChange}
            >
              <option value="all">All</option>
              <option value="reading">Reading</option>
              <option value="complete">Complete</option>
              <option value="later">Later</option>
              <option value="paused">On hold</option>
            </select>
          </form>
        </div>
        <p className="text-gray-600 mb-2">Showing: {filteredComics.length} comics {comicFilter != "all" ? `- Filtered by status: ${comicFilter}` : ""}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredComics.map((comic, index) => {
            // Find matching user comic entry (for status)
            const userComic = userData?.comics.find(
              (c: any) => c.comic_id === comic._id,
            );

            if (!userComic) return null;

            const status = statusConfig[userComic.status];

            return (
              <div key={index}>
                <img src={comic.picture} alt={`Cover of ${comic.title}`} />

                <div className="py-3 px-4 flex items-center justify-between bg-gray-300">
                  <p className="text-md lg:text-xl">{comic.title}</p>

                  <section
                    className={`flex py-1 px-2 rounded-xl gap-2 items-center outline-1 
            ${status.bg} ${status.outline} ${status.color}`}
                  >
                    <img src={status.icon} width={20} />
                    <p>{status.text}</p>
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
