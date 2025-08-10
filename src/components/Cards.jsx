import React, { useState } from 'react'
import Card from './Card'

const Cards = (props) => {

    const [likedCourses,setLikedCourses]=useState([]);

    let {cardData,category} = props;
    const getALLCardData = ()=>{

        if(category === "All"){

             let allCardData=[];
             Object.values(cardData).forEach( (arrays) =>{
              
            arrays.forEach( (item) =>{
                allCardData.push(item);
            })
        })

         return allCardData;
        }
        else{
            return cardData[category];

        }
          

    }

  return (
    <div>
        {

               getALLCardData().map( (data) =>{
                   return  (
                      <Card key={data.id} data={data}  likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
                   )
               })
        }
    </div>
  )
}

export default Cards