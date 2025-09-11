import { useState, useEffect } from "react";
import axios from "axios";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get<User[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-[36px] font-bold mb-4">Users</h1>

      {loading && (
        <div className="text-center text-gray-500">Loading...</div>
      )}
      
      {users.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white border border-gray-200 rounded-xl p-4"
            >
              <h2 className="text-[24px] font-semibold">{user.name}</h2>
              <p className="text-sm text-gray-600">@{user.username}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Users;
