
import { useEffect,useState } from 'react'
import './App.css'
import Cards from './components/Cards'
import Filter from './components/Filter'
import Navbar from './components/Navbar'
import { filterData,apiUrl } from './data'
import { toast } from 'react-toastify'
import Spinner from './components/Spinner'


function App() {

  const [cardData,setCardData] = useState([]);
  const [loading,setLoading] = useState(true);
  const [category,setCategory]=useState(filterData[0].title);


  useEffect (()=>{

    const fetchData=async () =>{
      
      setLoading(true);

            try{
                const response=await fetch(apiUrl);
                const output=await response.json();
                console.log(output);
              setCardData(output.data);
            }catch(error){
              toast.error("Something went wrong while fetching data")
            }

            setLoading(false);
    }

    fetchData();
  },[])

  return (

      <div>
          
          <div>
             <Navbar/>
          </div>

          <div>

            <Filter filterData={filterData} category={category}  setCategory={setCategory}/>

          </div>


          <div>
             {
              loading ? (<Spinner/>): (<Cards cardData={cardData} category={category}/>)
             }  
          
          </div>







      </div>

  )
}

export default App
