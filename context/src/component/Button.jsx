import React from "react";
import { UserContext } from "../context/userContext";
import { useContext } from "react";

const Button = () => {
  const { user, setUser } = useContext(UserContext);
  return <div> {user} </div>;
};

export default Button;
