import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCardViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCardViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCardViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCardViewContext = createContext<{
    state: CustomCardViewState;
    dispatch: React.Dispatch<CustomCardViewAction>;
} | undefined>(undefined);

const CustomCardViewReducer = (state: CustomCardViewState, action: CustomCardViewAction): CustomCardViewState => {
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

export const CustomCardViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCardViewReducer, initialState);

    return (
        <CustomCardViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomCardViewContext.Provider>
    );
};

export const useCustomCardView = () => {
    const context = useContext(CustomCardViewContext);
    if (!context) {
        throw new Error('useCustomCardView must be used within a CustomCardViewProvider');
    }
    return context;
};