import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(storedData);
  }, []);

  // when updating tasks, also update state + localStorage
  const updateEmployees = (newEmployees) => {
    setEmployees(newEmployees);
    localStorage.setItem("employees", JSON.stringify(newEmployees));
  };

  return (
    <AuthContext.Provider value={{ employees, setEmployees: updateEmployees }}>
      {children}
    </AuthContext.Provider>
  );
};
