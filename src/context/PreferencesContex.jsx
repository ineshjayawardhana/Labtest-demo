import { createcontext, usestate } from "react";

export const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
    const [theme, setTheme] = usestate("light");
    const [username, setUsername] = usestate("Student");

return(
    <PreferencesContext.Provider
        value={{ theme, setTheme, username, setUsername }}
    >
        {children}
    </PreferencesContext.Provider>

);
};