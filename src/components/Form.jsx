import React, { useEffect, useState, useRef } from "react";
import "./Form.css";
import { v4 as uuidv4 } from "uuid";

const Form = ({ passwordArray, savePasswords, editingPassword, clearEditing }) => {
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const imgref = useRef();
  const passwordRef = useRef();

  useEffect(() => {
    if (editingPassword) {
      setForm({
        site: editingPassword.site,
        username: editingPassword.username,
        password: editingPassword.password,
      });
      if (passwordRef.current) {
        passwordRef.current.type = "password";
      }
      if (imgref.current) {
        imgref.current.src = "/hide_icon.gif";
      }
    }
  }, [editingPassword]);

  const savePassword = () => {
    if (!form.site || !form.username || !form.password) return;

    const updatedArray = editingPassword
      ? passwordArray.map((item) =>
          item.id === editingPassword.id ? { ...item, ...form } : item
        )
      : [...passwordArray, { ...form, id: uuidv4() }];

    savePasswords(updatedArray);
    setForm({ site: "", username: "", password: "" });
    if (passwordRef.current) {
      passwordRef.current.type = "password";
    }
    clearEditing();
  };

  const show_password = () => {
    if (!passwordRef.current) return;

    if (passwordRef.current.type === "password") {
      if (imgref.current) imgref.current.src = "/view.gif";
      passwordRef.current.type = "text";
    } else {
      if (imgref.current) imgref.current.src = "/hide_icon.gif";
      passwordRef.current.type = "password";
    }
  };

  const handlechange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="Form_holder">
        <input
          required
          type="text"
          onChange={handlechange}
          value={form.site}
          placeholder="Enter Website Url"
          name="site"
        />
        <input
          required
          type="text"
          onChange={handlechange}
          value={form.username}
          placeholder="Enter User Name"
          name="username"
        />
        <input
          ref={passwordRef}
          type="password"
          onChange={handlechange}
          value={form.password}
          placeholder="Enter Password"
          name="password"
          required
        />
        <button
          type="button"
          style={{ backgroundColor: "transparent", border: "none" }}
          onClick={show_password}
        >
          <img ref={imgref} className="show_password" src="/hide_icon.gif" alt="" />
        </button>
        <button onClick={savePassword} className="save_password" type="button">
          <img src="/save.gif" alt="" /> {editingPassword ? "Update Password" : "Save Password"}
        </button>
      </div>
    </>
  );
};

export { Form };

