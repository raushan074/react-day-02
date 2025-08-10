import { set } from 'mongoose'
import React from 'react'

const Filter = ({filterData, category,setCategory}) => {

    const handleCategory = (title) =>{
        setCategory(title);
    }
   return (
    <div>
           {filterData.map( (data)=>{
            return (
                <button onClick={ ()=>handleCategory(data.title)}
                >{data.title}</button>
            )
           })}
    </div>
  )
}

export default Filter