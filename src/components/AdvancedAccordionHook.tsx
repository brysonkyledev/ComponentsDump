import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
}

interface SmartDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartDropdownProviderContext = createContext<{
    state: SmartDropdownProviderState;
    dispatch: React.Dispatch<SmartDropdownProviderAction>;
} | undefined>(undefined);

const SmartDropdownProviderReducer = (state: SmartDropdownProviderState, action: SmartDropdownProviderAction): SmartDropdownProviderState => {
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

export const SmartDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartDropdownProviderReducer, initialState);

    return (
        <SmartDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartDropdownProviderContext.Provider>
    );
};

export const useSmartDropdownProvider = () => {
    const context = useContext(SmartDropdownProviderContext);
    if (!context) {
        throw new Error('useSmartDropdownProvider must be used within a SmartDropdownProviderProvider');
    }
    return context;
};