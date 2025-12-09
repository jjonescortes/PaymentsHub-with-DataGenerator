import React, { createContext, useContext, useState } from 'react';

const LayoutContext = createContext({
    topBarContent: null,
    setTopBarContent: () => { }
});

export const useLayoutContext = () => useContext(LayoutContext);

export const LayoutProvider = ({ children }) => {
    const [topBarContent, setTopBarContent] = useState(null);

    return (
        <LayoutContext.Provider value={{ topBarContent, setTopBarContent }}>
            {children}
        </LayoutContext.Provider>
    );
};
