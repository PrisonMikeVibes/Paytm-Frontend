import SignupForm from "./Auth/singup"
import SigninForm from "./Auth/singin"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./Dashboard/dashboard"
import { Transaction } from "./transaction"

function App() {
  return (
    <BrowserRouter>
      <Routes>
     
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/" element={<SigninForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transaction" element={<Transaction></Transaction>}></Route>
        <Route path="*" element={<div>this route doesnt exist</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
