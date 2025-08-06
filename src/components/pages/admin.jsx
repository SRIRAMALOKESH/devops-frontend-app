import { useEffect, useState } from "react";

const AdminPortal = () => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ username: "", password: "", role: "user" });
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);

    const chats = JSON.parse(localStorage.getItem("chatHistory")) || [];
    setChatHistory(chats);
  }, []);

  const saveUsers = (updatedUsers) => {
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
  };

  const handleAddUser = () => {
    if (newUser.username && newUser.password) {
      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers);
      setNewUser({ username: "", password: "", role: "user" });
    }
  };

  const handleDeleteUser = (username) => {
    const updatedUsers = users.filter((u) => u.username !== username);
    saveUsers(updatedUsers);
  };

  const handleUpdateUser = (index, key, value) => {
    const updatedUsers = [...users];
    updatedUsers[index][key] = value;
    saveUsers(updatedUsers);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Panel - User Management</h2>
      <div className="mb-6">
        <input
          placeholder="Username"
          className="border p-2 mr-2"
          value={newUser.username}
          onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
        />
        <input
          placeholder="Password"
          className="border p-2 mr-2"
          value={newUser.password}
          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
        />
        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleAddUser}>
          Add User
        </button>
      </div>

      <table className="w-full border mb-6">
        <thead>
          <tr>
            <th className="border p-2">Username</th>
            <th className="border p-2">Password</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={idx}>
              <td className="border p-2">
                <input
                  value={user.username}
                  onChange={(e) => handleUpdateUser(idx, "username", e.target.value)}
                  className="border p-1"
                />
              </td>
              <td className="border p-2">
                <input
                  value={user.password}
                  onChange={(e) => handleUpdateUser(idx, "password", e.target.value)}
                  className="border p-1"
                />
              </td>
              <td className="border p-2">
                <select
                  value={user.role}
                  onChange={(e) => handleUpdateUser(idx, "role", e.target.value)}
                  className="border p-1"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="border p-2">
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDeleteUser(user.username)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="text-2xl font-bold mb-4">Chat History</h2>
      {chatHistory.length === 0 ? (
        <p>No chat history found.</p>
      ) : (
        <ul className="border p-4 rounded">
          {chatHistory.map((chat, idx) => (
            <li key={idx} className="mb-2">
              <strong>{chat.username}</strong>: {chat.message}{" "}
              <small>({new Date(chat.timestamp).toLocaleString()})</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminPortal;
