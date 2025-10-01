import React from 'react'

const Item = ({id, name, onDelete}) => {
  return (
     <li>
        <span>{name}</span>
        &nbsp;
        <button onClick={()=>onDelete(id)}>Delete</button>
    </li>
  )
}

export default Item
