import React, { createContext, useContext, useState } from 'react';
import { Appearance } from 'react-native';


const ThemeContext = createContext({
  isDarkmode: false,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [isDarkmode, setIsDarkmode] = useState(Appearance.getColorScheme() === 'dark');

  const toggleTheme = () => {
    setIsDarkmode(prevMode => !prevMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkmode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
