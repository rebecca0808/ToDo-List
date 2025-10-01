import React from 'react'
import {useState} from 'react'

const AddForm = ({onAddItem}) => {
  const [value, setValue] = useState('')
  return (
    <form 
      onSubmit={(event)=>{
        event.preventDefault();
        onAddItem(value)
        setValue('')
    }}>
        <input 
          type="text"
          value={value}
          onChange={(e)=> setValue(e.target.value)} 
        />
        &nbsp;
        <button 
          type="submit" 
          style={{color: "green"}}
        >
            Add
        </button>  
    </form>
  )
}

export default AddForm
