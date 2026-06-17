import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
  <>
  
  <div className='nav_holder' style={{padding:'15px',backgroundColor:'rgba(0,0,0,0.8)',borderRadius:'10px',height:'20px'}}>  <img src="/studio logo.png" height="20px"  alt="" />
  <div className='navchiledcontainer'>
    <ul><a href='./' className="navchiled">HOME</a>
    <a href='./'className="navchiled">LOGIN</a>
    
    <a href='./'className="navchiled">SIGNUP</a></ul>
  </div>

  </div>
  
  </>
  )
}

export default Navbar