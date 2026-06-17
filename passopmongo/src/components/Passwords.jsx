import React, { useState, useEffect } from "react";
import "./passwords.css";
import Data from "./data";

const Passwords = () => {
  const [Pass, setPass] = useState([]);


  const deletepassword = (id) => {
    console.log("deleeting password with id ",id);
  
  }

  useEffect(() => {
    const storedPasswords = localStorage.getItem("password");
    if (storedPasswords) {
      setPass(JSON.parse(storedPasswords));
    }
  }, []);

  return (
    <>
      <div className="saved_passwords">
        <h1 style={{ margin: "10px", color: "black" }}>Saved Passwords</h1>
        <table>
        {Pass.length === 0 && <div>No Passwords to Show</div>}
            {Pass.length > 0 &&
              Pass.map((hello, index) => (
                <Data
                  
                  sno={index + 1}
                  url={hello.site}
                  username={hello.username}
                  password={hello.password}
                />
              ))}
        </table>
      </div>
    </>
  );
};

export default Passwords;
