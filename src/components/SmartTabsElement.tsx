import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicModalContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicModalContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicModalContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicModalContainerContext = createContext<{
    state: DynamicModalContainerState;
    dispatch: React.Dispatch<DynamicModalContainerAction>;
} | undefined>(undefined);

const DynamicModalContainerReducer = (state: DynamicModalContainerState, action: DynamicModalContainerAction): DynamicModalContainerState => {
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

export const DynamicModalContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicModalContainerReducer, initialState);

    return (
        <DynamicModalContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicModalContainerContext.Provider>
    );
};

export const useDynamicModalContainer = () => {
    const context = useContext(DynamicModalContainerContext);
    if (!context) {
        throw new Error('useDynamicModalContainer must be used within a DynamicModalContainerProvider');
    }
    return context;
};