import { useState, useEffect } from "react";

const Profile = () => {
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleSave = () => {
    if (newPassword.trim() === "") {
      alert("Password cannot be empty.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const updatedUser = { ...user, password: newPassword };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    setNewPassword("");
    setConfirmPassword("");
    alert("Password updated successfully!");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profile</h2>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium">Full Name:</label>
        <p className="bg-gray-200 p-2 rounded">{user.fullName}</p>
      </div>


      <div className="mb-4">
        <label className="block text-gray-700 font-medium">Email:</label>
        <p className="bg-gray-200 p-2 rounded">{user.email}</p>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium">Password:</label>
        {isEditing ? (
          <>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mt-2"
              placeholder="Enter new password"
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded mt-2"
              placeholder="Re-enter new password"
            />
          </>
        ) : (
          <div className="flex items-center bg-gray-200 p-2 rounded">
            <span className="flex-1">{showPassword ? user.password : "********"}</span>
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="ml-2 text-blue-500 hover:underline"
            >
              {showPassword ? "Hide" : "View"}
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <button
          onClick={handleSave}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Edit Password
        </button>
      )}
    </div>
  );
};

export default Profile;
