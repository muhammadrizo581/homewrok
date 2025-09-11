import { Routes, Route } from "react-router-dom";
import Foods from "./Components/Foods";
import ToDoList from "./Components/ToDoList";
import Users from "./Components/Users";
import Header from "./Components/Header";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<ToDoList />} />
        <Route path="/users" element={<Users />} />
        <Route path="/foods" element={<Foods />} />
      </Routes>
    </>
  );
};

export default App;
