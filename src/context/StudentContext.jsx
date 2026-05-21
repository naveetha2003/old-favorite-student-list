import { createContext, useContext, useEffect, useState } from "react";

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {

  
  const [favorites, setFavorites] = useState(() => {
    const data = localStorage.getItem("favorites");
    return data ? JSON.parse(data) : [];
  });

  const students = [
    { id: 1, name: "Arun", course: "React JS" },
    { id: 2, name: "Kavi", course: "Java" },
    { id: 3, name: "Divya", course: "Python" },
    { id: 4, name: "Vicky", course: "Node JS" }
  ];

  
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (student) => {
    setFavorites((prev) => {
      const exists = prev.find((s) => s.id === student.id);
      if (exists) return prev;
      return [...prev, student];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <StudentContext.Provider value={{ students, favorites, addFavorite, removeFavorite }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = () => useContext(StudentContext);