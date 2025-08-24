import axios from "axios";
import { useEffect, useRef, useState } from "react";
import SendMoneyPopup from "./card";
import { useNavigate } from "react-router-dom";
export default function Dashboard() {
   

    

      const navigate = useNavigate();
      // const [userExist,setUserExist] = useState<boolean>();   user debounce  

       const logoutHandler = () =>{
        
        localStorage.clear();
        navigate('/');

  }
  
    const [username,setUserName] = useState([]);

    const [popUp,setPopUP]=useState(Boolean);

    const[balance,setBalance] = useState(true);
    const nameRef = useRef('');


  const changeHandler = async ()=>{
    //@ts-ignore
      if (!nameRef.current?.value || nameRef.current?.value.trim() === "") {
    setUserName([]); // clear results if empty
    return;
  }
     const token = localStorage.getItem("token");
   
    const res = await axios.get(`http://localhost:3000/api/v1/user/bulk?name=${nameRef?.current?.value}`,{
         headers: {
    Authorization: `Bearer ${token}`,  // common practice
  },

    })
    if(res.data.length===0){
        //  setUserExist(false);
        // setUserExist(true);
        setUserName([])
    }

    if(res.status===200){
      //  setUserExist(false);
           setUserName(res.data);

           
           
    }
    if(res.status===400){
        alert("please provide a search name ")
    }


  }
  

  const [user,setUser] = useState({});

  useEffect(()=>{
    const fetchContent = async ()=>{
               
         const token = localStorage.getItem("token");

   const res = await axios.get("http://localhost:3000/api/v1/user/info", {
  headers: {
    Authorization: `Bearer ${token}`,  // common practice
  },
});
            setUser(res.data.user);
            console.log(res.data.user);
    }
   
    fetchContent();
    setBalance(false);

  },[balance])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <div className="flex justify-between items-center p-6 border-b bg-white">
        <h1 className="text-2xl font-bold">Payments App</h1>
        <div className="flex items-center space-x-3">
        
          <span className="text-gray-700">Hello, {user?.userId?.firstname}</span>
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-lg font-semibold">
            U
          </div>
        </div>
      </div>

      {/* Balance */}
      <div className="p-6">
        <h2 className="text-xl font-semibold">
            
          Your Balance Rs- <span className="ml-2 text-gray-800 font-bold">{user?.balance}</span>
        </h2>
      </div>

      {/* Users */}
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-3">Users</h3>
        <input
          type="text"
          placeholder="Search users..."
          //@ts-ignore
          ref={nameRef}
        
          onChange={()=> setTimeout(
              
            changeHandler,1000)}
          className="w-full px-4 py-2 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-400 outline-none"
        />

        <div className="space-y-4">

       {/* {userExist &&  <div> user doesnt exist</div>}  */}
          {username?.map((user) => (
            <div
              key={user.userId}
              className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm"
            >
              {/* Avatar + Name */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 font-bold">
                  {user.firstname.charAt(0)}
                </div>
            
                <span className="font-medium">{user.firstname} {user.lastname}</span>
              </div>

              {/* Action Button */}
              <button  className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"  onClick={()=>setPopUP(true)}>
                Send Money
              </button>
              {popUp && <SendMoneyPopup userId={user.userId} setBalance={setBalance}  setOpen={setPopUP}></SendMoneyPopup>}
            </div>
          ))}

         <div className="fixed bottom-0 left-0 w-full bg-white shadow-md py-3">
  <div className="flex justify-around">
  
    <button onClick={()=>navigate('/transaction')} className="bg-blue-200 hover:bg-blue-300 text-black font-semibold py-2 px-4 rounded-lg">
      Transactions History
    </button>


   

 
    <button onClick={logoutHandler}
     className="bg-blue-200 hover:bg-blue-300 text-black font-semibold py-2 px-4 rounded-lg">
      Sign Out
    </button>
  </div>
</div>

        </div>
      </div>
    </div>
  );
}
