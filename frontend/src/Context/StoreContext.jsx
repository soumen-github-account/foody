import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";
import { getMe } from "../services/authService";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

 const fetchUser = async () => {
    const token = localStorage.getItem('token');
    if(!token){
      setLoading(false);
      return;
    }

    getMe(token).
    then((res)=>{
      setUser(res.data);
      console.log(res.data);
    }).
    catch(() => {
      localStorage.removeItem("token");
      return;
    }).finally(() => {
        setLoading(false);
      });
  }

  useEffect(()=>{
    fetchUser();
  }, [])

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };


  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    user,
    isAuthenticated: !!user,
    loading,
    logout,
    fetchUser
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;