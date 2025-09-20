import React, { createContext, useState, useContext } from "react";

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);

  const openCreateTask = () => setIsCreateTaskOpen(true);
  const closeCreateTask = () => setIsCreateTaskOpen(false);
  const toggleCreateTask = () => setIsCreateTaskOpen(prev => !prev);

  return (
    <ModalContext.Provider value={{ isCreateTaskOpen, openCreateTask, closeCreateTask, toggleCreateTask }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
