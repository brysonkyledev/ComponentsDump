import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveFormWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveFormWrapperContext = createContext<{
    state: InteractiveFormWrapperState;
    dispatch: React.Dispatch<InteractiveFormWrapperAction>;
} | undefined>(undefined);

const InteractiveFormWrapperReducer = (state: InteractiveFormWrapperState, action: InteractiveFormWrapperAction): InteractiveFormWrapperState => {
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

export const InteractiveFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveFormWrapperReducer, initialState);

    return (
        <InteractiveFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveFormWrapperContext.Provider>
    );
};

export const useInteractiveFormWrapper = () => {
    const context = useContext(InteractiveFormWrapperContext);
    if (!context) {
        throw new Error('useInteractiveFormWrapper must be used within a InteractiveFormWrapperProvider');
    }
    return context;
};