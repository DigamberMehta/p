import React from "react";
import { UserContext } from "./context/userContext";
import Navbar from "./component/Navbar";
import { useState, useEffect } from "react";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser("Digamber");
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Navbar />
    </UserContext.Provider>
  );
};

export default App;
