import { Navigate,useLocation,Outlet} from "react-router-dom";
import { UseAuth } from "../context/AuthContext";

export default function ProtectedRoute({adminOnly = false}){
    const {user,loading,isAdmin} = UseAuth();
    const location =useLocation();

    if(loading) return <p style={{padding:40}}> Loading ... </p>
    if(!user) return <Navigate to={"/login"} state={{from : location}} replace />
    if(adminOnly && !isAdmin) return <Navigate to="/"  replace />

    return <Outlet />;
}