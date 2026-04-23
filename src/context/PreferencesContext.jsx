import { createContext, useState } from "react";

export const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");
    const [username, setUsername] = useState("Student");

return(
    <PreferencesContext.Provider
        value={{ theme, setTheme, username, setUsername }}
    >
        {children}
    </PreferencesContext.Provider>

);
};
