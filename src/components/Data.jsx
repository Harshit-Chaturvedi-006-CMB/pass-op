import React, { useState } from "react";

const Data = ({ sno, url, username, password, id, onDelete, onEdit }) => {
  const [hidden, setHidden] = useState(true);
  const masked = password ? "•".repeat(password.length) : "••••••••";

  return (
    <>
      <tr>
        <td className="table-items">{sno}</td>
        <td className="table-items">
          <a target="_blank" rel="noreferrer" href={url}>
            {url}
          </a>
        </td>
        <td className="table-items">{username}</td>
        <td className="table-items">
          {hidden ? masked : password}
          <img
            onClick={() => setHidden((prev) => !prev)}
            height={"15px"}
            style={{
              borderRadius: "10px",
              position: "relative",
              top: "2px",
              left: "4px",
              cursor: "pointer",
            }}
            src={hidden ? "/view.gif" : "/hide_icon.gif"}
            alt={hidden ? "Show password" : "Hide password"}
          />
          <img
            onClick={() => {
              navigator.clipboard.writeText(password);
            }}
            height={"15px"}
            style={{
              borderRadius: "10px",
              position: "relative",
              top: "2px",
              left: "8px",
              cursor: "pointer",
            }}
            src="/copy.gif"
            alt="Copy password"
          />
        </td>
        <td className="table-items">
          <button
            type="button"
            style={{ borderRadius: "10px", border: "none" }}
            className="action"
            onClick={() => onEdit({ id, site: url, username, password })}
          >
            <img style={{ width: "15px" }} src="/edit.svg" alt="Edit" />
          </button>
          <button
            type="button"
            style={{ borderRadius: "10px", border: "none" }}
            className="action"
            onClick={() => onDelete(id)}
          >
            <img style={{ width: "15px" }} src="/delete.svg" alt="Delete" />
          </button>
        </td>
      </tr>
    </>
  );
};

export default Data;
