

import axios from "axios";
import { useRef, useState } from "react";

interface SendMoneyPopupProps {

    userId: string,
    setOpen: (open: boolean) => void;
    setBalance: (open: boolean) => void;
}

export default function SendMoneyPopup({ userId, setOpen, setBalance }: SendMoneyPopupProps) {
   
    const moneyRef = useRef<HTMLInputElement>(null);
    const moneyHandler = async () => {

        const token = localStorage.getItem("token");
        const amount = Number(moneyRef.current?.value || 0);
        console.log("meney button clicked");

        try {
            const res = await axios.post(`http://localhost:3000/api/v1/account/transfer`, {
                id: userId,
                //@ts-ignore
                amount: amount


            }, {
                headers: {
                    Authorization: `Bearer ${token}`,  // common practice
                },
            })
            

            if (res.status === 200) {
                alert("tarnsection compelted")
                setOpen(false);
                setBalance(true);
 try{
               const res =   await axios.post('http://localhost:3000/api/v1/account/transaction', {
                    userId:userId,
                    
                    amount:amount,
                 

                }, {
 
                    headers: {
                        Authorization: `Bearer ${token}`,  // common practice
                    },

                })

                if(res.status===200){
                    console.log("bhadhai ho bhai")
                }
            }catch(e){
                console.log(e);
            }

               

            }

        } catch (error) {

            //@ts-ignore
            console.error("Transfer error:", error.response?.data || error.message);
            //@ts-ignore
            if (error.response?.status === 400) {
                //@ts-ignore
                alert(error.response.data.message || "You don’t have enough money");
            } else {
                alert("Transaction failed, try again");
            }

            setOpen(false);
        }

    }




    const [amount, setAmount] = useState("");

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
                <h2 className="text-lg font-semibold mb-4 text-center">Send Money</h2>

                {/* Input box */}
                <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    //@ts-ignore
                    ref={moneyRef}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                />

                {/* Send button */}
                <button
                    onClick={moneyHandler}
                    className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"

                >
                    Send Money
                </button>

                {/* Cancel button */}
                <button
                    onClick={() => setOpen(false)}
                    className="mt-3 w-full py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
}
