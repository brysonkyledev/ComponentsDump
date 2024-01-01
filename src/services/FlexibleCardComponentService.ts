import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableContextContext = createContext<{
    state: CustomTableContextState;
    dispatch: React.Dispatch<CustomTableContextAction>;
} | undefined>(undefined);

const CustomTableContextReducer = (state: CustomTableContextState, action: CustomTableContextAction): CustomTableContextState => {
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

export const CustomTableContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableContextReducer, initialState);

    return (
        <CustomTableContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableContextContext.Provider>
    );
};

export const useCustomTableContext = () => {
    const context = useContext(CustomTableContextContext);
    if (!context) {
        throw new Error('useCustomTableContext must be used within a CustomTableContextProvider');
    }
    return context;
};