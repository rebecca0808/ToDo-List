import React from 'react'
import Item from './Item.jsx'
import {useState} from 'react'

const List = ({items, onItemDelete}) => {
    return (
        <ul>
            {items.map((item) => (
                <Item 
                    key={item.id} 
                    id={item.id} 
                    name={item.name} 
                    onDelete={onItemDelete}/>
            ))}
        </ul>
    )
}

export default List
