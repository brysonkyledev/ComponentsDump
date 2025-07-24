import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTableWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTableWrapperContext = createContext<{
    state: AdvancedTableWrapperState;
    dispatch: React.Dispatch<AdvancedTableWrapperAction>;
} | undefined>(undefined);

const AdvancedTableWrapperReducer = (state: AdvancedTableWrapperState, action: AdvancedTableWrapperAction): AdvancedTableWrapperState => {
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

export const AdvancedTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTableWrapperReducer, initialState);


// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
    return (
        <AdvancedTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTableWrapperContext.Provider>
    );
};

export const useAdvancedTableWrapper = () => {
    const context = useContext(AdvancedTableWrapperContext);
    if (!context) {
        throw new Error('useAdvancedTableWrapper must be used within a AdvancedTableWrapperProvider');
    }
    return context;
};