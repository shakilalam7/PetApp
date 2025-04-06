// components/PetContext.js
import React, { createContext, useContext, useState } from 'react';

export const PetContext = createContext();

export const usePetContext = () => {
  const context = useContext(PetContext);
  if (!context) {
    throw new Error("usePetContext must be used within a PetProvider");
  }
  return context;
};

export const PetProvider = ({ children }) => {
  const [pets, setPets] = useState([]);

  const addPet = (pet) => {
    setPets((prev) => [...prev, pet]);
  };

  return (
    <PetContext.Provider value={{ pets, addPet }}>
      {children}
    </PetContext.Provider>
  );
};
