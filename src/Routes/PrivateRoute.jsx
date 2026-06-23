import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import LoadingPage from "../Components/LoadingPage";


const PrivateRoute = ({children}) => {
    const {user, loading} = useAuth()
    const location = useLocation()


    if(loading){
        return <LoadingPage></LoadingPage>
    }
    
    if(user){
        return children;
    }
    
    return <Navigate to='/login' state={location.pathname}></Navigate>
};

export default PrivateRoute;