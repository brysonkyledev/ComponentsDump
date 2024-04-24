import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTableContextContext = createContext<{
    state: ResponsiveTableContextState;
    dispatch: React.Dispatch<ResponsiveTableContextAction>;
} | undefined>(undefined);

const ResponsiveTableContextReducer = (state: ResponsiveTableContextState, action: ResponsiveTableContextAction): ResponsiveTableContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTableContextReducer, initialState);

    return (
        <ResponsiveTableContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTableContextContext.Provider>
    );
};

export const useResponsiveTableContext = () => {
    const context = useContext(ResponsiveTableContextContext);
    if (!context) {
        throw new Error('useResponsiveTableContext must be used within a ResponsiveTableContextProvider');
    }
    return context;
};