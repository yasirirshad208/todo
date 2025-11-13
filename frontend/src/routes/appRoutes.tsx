import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Task from "../pages/Task";


const AppRoutes = ()=>{
   return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/task" element={<Task />} />
      </Routes>
    </Router>
  );

}

export default AppRoutes