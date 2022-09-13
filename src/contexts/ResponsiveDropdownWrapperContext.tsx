import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicMenuProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuProviderContext = createContext<{
    state: DynamicMenuProviderState;
    dispatch: React.Dispatch<DynamicMenuProviderAction>;
} | undefined>(undefined);

const DynamicMenuProviderReducer = (state: DynamicMenuProviderState, action: DynamicMenuProviderAction): DynamicMenuProviderState => {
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

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
            return state;
    }
};

export const DynamicMenuProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuProviderReducer, initialState);

    return (
        <DynamicMenuProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuProviderContext.Provider>
    );
};

export const useDynamicMenuProvider = () => {
    const context = useContext(DynamicMenuProviderContext);
    if (!context) {
        throw new Error('useDynamicMenuProvider must be used within a DynamicMenuProviderProvider');
    }
    return context;
};