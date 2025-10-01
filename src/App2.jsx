import React from 'react'
import AddForm from './components/AddForm'
import List from './components/List'
import {useState} from 'react'

const App2 = () => {
    const [items, setItems] = useState([])
    return (
        <div>
            <h1>ToDo List</h1>
            <AddForm onAddItem={(value)=>setItems([...items, {id: items.length+1, name:value}])}/>
            <List items={items} onItemDelete={(id)=>setItems(items.filter((item)=>item.id !== id))}/>
        </div>
    )
}

export default App2
