import axios from "axios"
import { useEffect, useState } from "react"


export const Transaction  = () =>{
  const [history,setHistory] = useState([]);
    
    useEffect(()=>{
    const token = localStorage.getItem("token");
  
        const fetchContent = async()=>{

            const res = await axios.get('http://localhost:3000/api/v1/account/transaction',{
                
                headers: {
                    Authorization: `Bearer ${token}`,  // common practice
                }
            })
            //@ts-ignore
            setHistory(res.data);
        }

   fetchContent();
    },[])




    return <div>

      <div className="min-h-screen bg-gray-900 flex flex-col items-center p-6">

  <h1 className="bg-gray-300 text-red-900 text-xl font-semibold px-8 py-2 mb-6 rounded">
    Transaction History
  </h1>

 { history?.map((user,i)=>( 
  <div className="w-full max-w-2xl space-y-4 ">

    <div className="flex justify-between bg-gray-300 text-black text-lg px-6 py-4 rounded">
        
      <span key={i}>{user?.firstname}</span>
      <span key={i}> {user?.amount}</span>
      <span key={i}> {user?.type}</span>
    </div>

  

 


  </div>))}
</div>


    </div>
}