import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/Home";
import CreateGroup from "./pages/CreateGroup";
import Chat from "./pages/Chat";
import Register from "./pages/Register";
import Profile from "./pages/ProfilePage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create" element={<CreateGroup />} />
        <Route path="/chat/:id" element={<Chat />} />
           <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;