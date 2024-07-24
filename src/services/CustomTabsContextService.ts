import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormProviderContext = createContext<{
    state: AdaptiveFormProviderState;
    dispatch: React.Dispatch<AdaptiveFormProviderAction>;
} | undefined>(undefined);

const AdaptiveFormProviderReducer = (state: AdaptiveFormProviderState, action: AdaptiveFormProviderAction): AdaptiveFormProviderState => {
    switch (action.type) {
        case 'SET_LOADING':

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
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

export const AdaptiveFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormProviderReducer, initialState);

    return (
        <AdaptiveFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormProviderContext.Provider>
    );
};

export const useAdaptiveFormProvider = () => {
    const context = useContext(AdaptiveFormProviderContext);
    if (!context) {
        throw new Error('useAdaptiveFormProvider must be used within a AdaptiveFormProviderProvider');
    }
    return context;
};