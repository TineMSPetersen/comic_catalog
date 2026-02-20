import React, { useState } from "react";

type EditProfileProps = {
  backendUrl: string;
  token: string;
};

const EditProfile: React.FC<EditProfileProps> = ({ backendUrl, token }) => {
  const userId = "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [currentAvatar, setCurrentAvatar] = useState("");

  const [currentPassword, setcurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [changingPassword, setChangingPassword] = useState(false);

  return (
    <div>
      <h1 className="text-3xl mb-5">Edit Profile</h1>
      <form className="flex flex-col gap-5" action="">
        <div>
          <label className="text-xl block mb-1" htmlFor="username">
            Username:
          </label>
          <input
            className="py-1 px-2 outline-1 outline-black rounded-lg"
            onChange={(e) => setName(e.target.value)}
            type="text"
            name="username"
            id="username"
            value={name}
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
