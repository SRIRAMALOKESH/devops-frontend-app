
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./components/pages/Home";
import  { ChatBot } from "./components/pages/Chat";
import LoginSignup from "./components/pages/login";
import GPTsPage from "./components/pages/GPTsPage";
import Navbar from "./components/Navbar";
import Profile from "./components/pages/Profile";
import AdminPortal from "./components/pages/admin";


const App = () => {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chat" element={<ChatBot/> }/>
        <Route path="/login" element={<LoginSignup/>} />
        <Route path="/explore" element={<GPTsPage/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/admin" element={<AdminPortal/>}/>
      </Routes>
    </Router>
  );
};

export default App;
