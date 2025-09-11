import { useEffect, useState } from "react";
import axios from "axios";

interface IFoods {
  id: number;
  name: string;
  tags: string[];
  rating: number;
  image: string;
}

const Foods = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<IFoods[]>([]);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => setData(res.data.recipes))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-[36px] font-bold mb-6">Foods</h1>

      {loading && <div className="text-center text-gray-500">Loading...</div>}
      
      <div className="grid grid-cols-3 gap-6">
          {data.map((food) => (
            <div
              key={food.id}
              className="bg-white border border-gray-200 rounded-[20px] p-4 flex flex-col"
            >
              <img
                src={food.image}
                alt=""
                className="w-[100%] object-cover rounded-[20px] mb-4"
              />
              <h2 className="text-[24px] font-semibold mb-[10px]">{food.name}</h2>

              <div className="flex flex-wrap gap-2 mb-3">
                {food.tags.map((tag, index) => (
                  <span key={index} className="px-[10px] py-[5px] bg-gray-100 text-gray-700 text-[14px] rounded-full" >
                    #{tag}
                  </span>
                ))}
              </div>
              <p className="text-[14px] font-medium">
                ⭐ {food.rating}
              </p>
            </div>
          ))}
        </div>
    </div>
  );
};

export default Foods;
