import React from 'react'

import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";

import { toast } from 'react-toastify';

const Card = ({data,likedCourses,setLikedCourses}) => {

    const handleLike =() =>{
        if(likedCourses.includes(data.id)){
            setLikedCourses(likedCourses.filter ((id) =>id!==data.id));
            toast.warning("liked removed");
        }
        else{
            setLikedCourses([...likedCourses,data.id]);
            toast.success("liked added");
        }
    }

  return (
    <div>
          
          <div>
              <img src={data.image.url} alt="" />
          </div>
          
            <div>
                <button onClick={handleLike}>

                      { likedCourses.includes(data.id) ?(<FaHeart fontSize="1.75 rem"/>): (<CiHeart fontSize="1.75rem"/>)}
                </button>
            </div>

            <div>
                <p>{data.title}</p>
                <p>{data.description}</p>
            </div>
    </div>
  )
}

export default Card