import React from "react";
import "./Logout.css";
import { FaHandPaper } from "react-icons/fa"; 

const Logout = () => {
  return (
    <div className="logout-page">
      <h1>You have been logged out</h1>
      <p>See you soon! <FaHandPaper/></p>
    </div>
  );
};

export default Logout;
