import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalContainerState = {
    isLoading: false,
    data: null,

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    error: null
};

const FlexibleModalContainerContext = createContext<{
    state: FlexibleModalContainerState;
    dispatch: React.Dispatch<FlexibleModalContainerAction>;
} | undefined>(undefined);

const FlexibleModalContainerReducer = (state: FlexibleModalContainerState, action: FlexibleModalContainerAction): FlexibleModalContainerState => {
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

export const FlexibleModalContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalContainerReducer, initialState);

    return (
        <FlexibleModalContainerContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalContainerContext.Provider>
    );
};

export const useFlexibleModalContainer = () => {
    const context = useContext(FlexibleModalContainerContext);
    if (!context) {
        throw new Error('useFlexibleModalContainer must be used within a FlexibleModalContainerProvider');
    }
    return context;
};