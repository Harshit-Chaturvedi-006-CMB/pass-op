import React from 'react'

const Data = (props) => {
 
  return (


<>

<tr>
    <td className="table-items">{props.sno}</td>
<td className="table-items"><a target='_blank' href={props.url}>{props.url}</a></td>
<td className="table-items">{props.username}</td>
<td className="table-items">{props.password}
  <img  onClick={() => {
    navigator.clipboard.writeText(props.password)
  }}  height={"15px"} style={{borderRadius:'10px',position:'relative',top:'2px',left:'4px'}} src="/copy.gif" alt="" />
  </td> 
<td className="table-items">
    <button style={{borderRadius:'10px',border:'none'}} className="action"><img style={{width:'15px'}} src="/edit.svg" alt="" /></button>
    <button   style={{borderRadius:'10px',border:'none'}} className="action"><img style={{width:'15px'}} src="/delete.svg" alt="" /></button>
</td>
</tr>

   
</>  )
}

export default Data