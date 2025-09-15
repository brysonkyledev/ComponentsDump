import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicTableHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicTableHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicTableHookState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicTableHookContext = createContext<{
    state: DynamicTableHookState;
    dispatch: React.Dispatch<DynamicTableHookAction>;
} | undefined>(undefined);

const DynamicTableHookReducer = (state: DynamicTableHookState, action: DynamicTableHookAction): DynamicTableHookState => {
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

export const DynamicTableHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicTableHookReducer, initialState);

    return (
        <DynamicTableHookContext.Provider value={ state, dispatch }>
            {children}
        </DynamicTableHookContext.Provider>
    );
};

export const useDynamicTableHook = () => {
    const context = useContext(DynamicTableHookContext);
    if (!context) {
        throw new Error('useDynamicTableHook must be used within a DynamicTableHookProvider');
    }
    return context;
};