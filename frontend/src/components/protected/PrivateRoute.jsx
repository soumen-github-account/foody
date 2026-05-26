import { Navigate } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";
import { useContext, useEffect } from "react";
import toast from "react-hot-toast";

const PrivateRoute = ({children}) => {
    const { isAuthenticated, loading } = useContext(StoreContext);

    useEffect(() => {
        if (!loading && !isAuthenticated) {
        toast("Please login or register first!", {
            icon: "⚠️",
        });
        }
    }, [loading, isAuthenticated]);

    if (loading) return <p>Loading...</p>;
    if (!isAuthenticated) return <Navigate to="/" replace />;

    return children; 
}

export default PrivateRoute;