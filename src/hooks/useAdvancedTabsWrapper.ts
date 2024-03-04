import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedAccordionElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedAccordionElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedAccordionElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedAccordionElementContext = createContext<{
    state: AdvancedAccordionElementState;
    dispatch: React.Dispatch<AdvancedAccordionElementAction>;
} | undefined>(undefined);

const AdvancedAccordionElementReducer = (state: AdvancedAccordionElementState, action: AdvancedAccordionElementAction): AdvancedAccordionElementState => {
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

export const AdvancedAccordionElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedAccordionElementReducer, initialState);

    return (
        <AdvancedAccordionElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedAccordionElementContext.Provider>
    );
};

export const useAdvancedAccordionElement = () => {
    const context = useContext(AdvancedAccordionElementContext);
    if (!context) {
        throw new Error('useAdvancedAccordionElement must be used within a AdvancedAccordionElementProvider');
    }
    return context;
};