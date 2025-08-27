import React, { createContext, useState, useContext } from 'react';

const SidenavContext = createContext();

export const useSidenav = () => {
  return useContext(SidenavContext);
};

export const SidenavProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true); 
  const [selectedOption, setSelectedOption] = useState(''); 

  const toggleSidenav = () => {
    setIsOpen((prev) => !prev);
  };

  const updateSelectedOption = (option) => {
    setSelectedOption(option); 
  };

  return (
    <SidenavContext.Provider
      value={{ isOpen, toggleSidenav, selectedOption, updateSelectedOption }}
    >
      {children}
    </SidenavContext.Provider>
  );
};
