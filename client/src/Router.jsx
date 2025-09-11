import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Signup from "./components/Signup"
import Signin from "./components/Signin"
import Dashboard from "./components/dashboard";

export const router = createBrowserRouter([
    {path : "/" , element: <App />}, 
    {path : "/register" , element: <Signup />}, 
    {path : "/login" , element: <Signin />}, 
    {path : "/dashboard" , element: <Dashboard />}, 

])