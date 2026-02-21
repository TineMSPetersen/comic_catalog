import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

type EditProfileProps = {
  backendUrl: string;
  token: string;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
};

const EditProfile: React.FC<EditProfileProps> = ({
  backendUrl,
  token,
  setToken,
}) => {
  type TokenPayload = {
    userId: string;
    username: string;
  };

  const decoded = jwtDecode<TokenPayload>(token);

  const userId = decoded.userId;

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [currentAvatar, setCurrentAvatar] = useState(
    "https://images.pexels.com/photos/7212714/pexels-photo-7212714.jpeg",
  );

  const [currentPassword, setcurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [changingPassword, setChangingPassword] = useState(false);

  const fetchUserData = async () => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/user/getedituserdata`,
        { userId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.data.success) {
        setUserName(response.data.userData.username);
        setEmail(response.data.userData.email);
        setAvatar(response.data.userData.avatar);
        setCurrentAvatar(response.data.userData.avatar);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message);
      console.error(error);
    }
  };

  const generateNewToken = async (userId: string, username: string) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/user/generatetoken`,
        { userId, username },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
        console.log(token)
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.message);
    }
  };

  const onSubmitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${backendUrl}/api/user/edituser`,
        {
          userId,
          username,
          email,
          avatar,
          changingPassword,
          password: currentPassword,
          newPassword,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (response.data.success) {
        toast.success("User info updated");
        await generateNewToken(userId, username);
        await fetchUserData();
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl mb-5">Edit Profile</h1>
      <form onSubmit={onSubmitHandler} className="flex flex-col gap-5">
        <div>
          <label className="text-xl block mb-1" htmlFor="username">
            Username:
          </label>
          <input
            className="py-1 px-2 outline-1 outline-black rounded-lg"
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            name="username"
            id="username"
            value={username}
          />
        </div>
        <div>
          <label className="text-xl block mb-1" htmlFor="email">
            Email:
          </label>
          <input
            className="py-1 px-2 outline-1 outline-black rounded-lg"
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            name="email"
            id="email"
            value={email}
          />
        </div>

        <div>
          <p className="text-xl block mb-1">Avatar:</p>
          <div className="flex gap-2 items-center">
            <img width={100} src={currentAvatar} alt="" />
            <div>
              <label className="text-md block mb-1" htmlFor="avatar">
                URL of new avatar:
              </label>
              <input
                className="py-1 px-2 outline-1 outline-black rounded-lg"
                onChange={(e) => setAvatar(e.target.value)}
                type="text"
                name="avatar"
                id="avatar"
                value={avatar}
              />
            </div>
          </div>
        </div>
        <div>
          <p className="text-xl block mb-1">Password:</p>
          {changingPassword ? (
            <div className="flex flex-col md:flex-row gap-2 md:gap-5 md:items-center">
              <div>
                <label className="text-md block mb-1" htmlFor="password">
                  Current Password:
                </label>
                <input
                  onChange={(e) => setcurrentPassword(e.target.value)}
                  className="py-1 px-2 outline-1 outline-black rounded-lg"
                  type="password"
                  name="password"
                  id="password"
                  value={currentPassword}
                />
              </div>
              <div>
                <label className="text-md block mb-1" htmlFor="newpassword">
                  New Password:
                </label>
                <input
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="py-1 px-2 outline-1 outline-black rounded-lg"
                  type="password"
                  name="newpassword"
                  id="newpassword"
                  value={newPassword}
                />
              </div>

              <p
                onClick={() => setChangingPassword(false)}
                className="cursor-pointer text-gray-400 mt-5"
              >
                Cancel password change
              </p>
            </div>
          ) : (
            <button
              onClick={() => setChangingPassword(true)}
              className="py-2 px-4 rounded-md text-white bg-black cursor-pointer"
            >
              Change Password
            </button>
          )}
        </div>
        <button
          className="mt-2 w-full py-2 px-4 rounded-md text-white bg-black cursor-pointer"
          type="submit"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
