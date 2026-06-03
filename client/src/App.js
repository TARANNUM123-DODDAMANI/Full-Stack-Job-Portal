import './App.css';
import ApplyJob from "./ApplyJob";
import Jobs from "./Jobs";
import Applications from "./Applications";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from './Home';
import Login from './Login';
import Register from './Register';
import Navbar from './Navbar';

function App() {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/apply-job" element={<ApplyJob />} />

        <Route path="/applications" element={<Applications />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;