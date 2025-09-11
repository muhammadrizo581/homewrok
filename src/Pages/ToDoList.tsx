import axios from "axios";
import { useEffect, useState } from "react";

interface ITodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const ToDoList = () => {
  const [data, setData] = useState<ITodo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
    
  useEffect(() => {
    setLoading(true);
    axios
      .get<ITodo[]>("https://jsonplaceholder.typicode.com/todos")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container capitalize mx-auto p-6">
      <h1 className="text-[36px] font-bold mb-6">To Do List</h1>
      {loading && <div className="text-center text-gray-500">Loading...</div>}

      <div className="grid grid-cols-3 gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-[16px] p-4 flex items-start gap-4"
          >
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-[14px] text-[gray]">
                ID: {item.id} User: {item.userId}
              </p>
            </div>

            <div className="self-center">
              {item.completed ? (
                <span className="text-sm px-3 py-1 rounded-[24px] bg-green-100 text-green-800">
                  Done
                </span>
              ) : (
                <span className="text-sm px-3 py-1 rounded-[24px] bg-yellow-100 text-yellow-800">
                  Pending
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToDoList;
