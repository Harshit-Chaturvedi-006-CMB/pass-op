import React, { useEffect, useState ,useRef } from "react";
import "./Form.css";
import { v4 as uuidv4 } from "uuid";

const Form = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  
  const imgref = useRef()
  const passwordRef = useRef("password")
  const savePassword = () => {
    const updatedArray = ([...passwordArray, {...form,id:uuidv4()}]);
    setpasswordArray(updatedArray);
    localStorage.setItem("password", JSON.stringify(updatedArray));
    console.log(updatedArray);
  };

const deletepassword = (id) => {
  console.log("deleeting password with id ",id);

}

const show_password = () =>{

console.log(passwordRef.current.type)
if(passwordRef.current.type === "password"){
  imgref.current.src = "/view.gif"
  passwordRef.current.type = "text"

}else{
  imgref.current.src = "/hide_icon.gif"
  passwordRef.current.type = "password"
}
  


}


  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const password = localStorage.getItem("password");
    if (password) {
      setpasswordArray(JSON.parse(password));
    }
  }, []);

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
        <button  style={{backgroundColor:'transparent',border:'none'}} onClick={show_password}><img ref={imgref} className="show_password" src="/hide_icon.gif" alt="" /></button>
        <button onClick={savePassword} className="save_password">
          <img src="/save.gif" alt="" /> Save Password
        </button>
      </div>
    </>
  );
};

export {Form};

