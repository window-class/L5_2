import React, { createContext, useContext, useState, useEffect } from "react"; 
import axios from "axios"; 
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"; 

import Register from './components/Register'; 
import Login from './components/Login';

import Home from "./Home";

// Vehicle Components
import AddVehicle from "./Add/AddVehicle";
import GetVehicle from "./Get/GetVehicle";
import UpdateVehicle from "./Update/UpdateVehicle";

// Customer Components
import AddCustomer from "./Add/AddCustomer";
import GetCustomer from "./Get/GetCustomer";
import UpdateCustomer from "./Update/UpdateCustomer";

// Reservation Components
import AddReservation from "./Add/AddReservation";
import GetReservation from "./Get/GetReservation";
import UpdateReservation from "./Update/UpdateReservation";

import FinalReport from "./FinalReport";


const AuthContext = createContext({}); 
export const useAuth = () => useContext(AuthContext); 
//  Protect with Outlet for hihg scalable pages... 
const Protected = () => { 
  const { isAuthenticated, loading } = useAuth(); 
  if (loading) return <div>Loading...</div>; 
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />; 
};


function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true); 
 
  const setAuthToken = (token) => { 
    if (token) { 
      axios.defaults.headers.common["x-auth-token"] = token; 
      localStorage.setItem("token", token); 
    } else { 
      delete axios.defaults.headers.common["x-auth-token"]; 
      localStorage.removeItem("token"); 
    } 
  }; 
 
  useEffect(() => { 
    const checkAuth = async () => { 
      const token = localStorage.getItem("token");
      if (token) {
        setAuthToken(token);
        try {
          const res = await axios.get("http://localhost:8080/api/auth/user");
          setUser(res.data); 
          setIsAuthenticated(true); 
        } catch { 
          setAuthToken(null); 
        } 
      } 
setLoading(false); 
}; 
checkAuth(); 
}, []); 
// use loginUser function 
const loginUser = async (token) => {
setAuthToken(token);
try {
const res = await axios.get("http://localhost:8080/api/auth/user");
setUser(res.data); 
setIsAuthenticated(true); 
return true; 
} catch { 
setAuthToken(null); 
return false; 
} 
}; 
const logoutUser = () => { 
setAuthToken(null); 
setIsAuthenticated(false); 
setUser(null); 
}; 
const authContextValue = { 
isAuthenticated, 
    user, 
    loading, 
    loginUser,   // again use loginUser and logoutUser functions 
    logoutUser, 
  };
  
  
    return (
       <AuthContext.Provider value={authContextValue}> 
       <BrowserRouter>
       <Routes>
          <Route path="/register" element={<Register />} /> 
          <Route path="/login" element={<Login />} /> 

        <Route element={<Protected />}>
                <Route path="/" element={<Home />} />
                
                {/* Vehicle Routes */}
                <Route path="/add-vehicle" element={<AddVehicle />} />
                <Route path="/get-vehicle" element={<GetVehicle />} />
                <Route path="/update-vehicle/:id" element={<UpdateVehicle />} />
                
                {/* Customer Routes */}
                <Route path="/add-customer" element={<AddCustomer />} />
                <Route path="/get-customer" element={<GetCustomer />} />
                <Route path="/update-customer/:id" element={<UpdateCustomer />} />
                
                {/* Reservation Routes */}
                <Route path="/add-reservation" element={<AddReservation />} />
                <Route path="/get-reservation" element={<GetReservation />} />
                <Route path="/update-reservation/:id" element={<UpdateReservation />} />

                {/* Report Route */}
                <Route path="/report" element={<FinalReport />} />
                </Route>
            </Routes>
        </BrowserRouter>
        </AuthContext.Provider>
    )
}

export default App;