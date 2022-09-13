import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveListHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveListHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveListHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveListHookContext = createContext<{
    state: InteractiveListHookState;
    dispatch: React.Dispatch<InteractiveListHookAction>;
} | undefined>(undefined);

const InteractiveListHookReducer = (state: InteractiveListHookState, action: InteractiveListHookAction): InteractiveListHookState => {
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

export const InteractiveListHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveListHookReducer, initialState);

    return (
        <InteractiveListHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveListHookContext.Provider>
    );
};

export const useInteractiveListHook = () => {
    const context = useContext(InteractiveListHookContext);
    if (!context) {
        throw new Error('useInteractiveListHook must be used within a InteractiveListHookProvider');
    }
    return context;
};