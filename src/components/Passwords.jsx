import React from "react";
import "./passwords.css";
import Data from "./data";

const Passwords = ({ Pass, onDelete, onEdit }) => {
  return (
    <>
      <div className="saved_passwords">
        <h1 style={{ margin: "10px", color: "black" }}>Saved Passwords</h1>
        <table>
          {Pass.length === 0 && <div>No Passwords to Show</div>}
          {Pass.length > 0 &&
            Pass.map((hello, index) => (
              <Data
                key={hello.id}
                id={hello.id}
                sno={index + 1}
                url={hello.site}
                username={hello.username}
                password={hello.password}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
        </table>
      </div>
    </>
  );
};

export default Passwords;
