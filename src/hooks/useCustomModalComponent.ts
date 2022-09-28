import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicAccordionContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicAccordionContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicAccordionContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicAccordionContainerContext = createContext<{
    state: DynamicAccordionContainerState;
    dispatch: React.Dispatch<DynamicAccordionContainerAction>;
} | undefined>(undefined);

const DynamicAccordionContainerReducer = (state: DynamicAccordionContainerState, action: DynamicAccordionContainerAction): DynamicAccordionContainerState => {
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

export const DynamicAccordionContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicAccordionContainerReducer, initialState);

    return (
        <DynamicAccordionContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicAccordionContainerContext.Provider>
    );
};

export const useDynamicAccordionContainer = () => {
    const context = useContext(DynamicAccordionContainerContext);
    if (!context) {
        throw new Error('useDynamicAccordionContainer must be used within a DynamicAccordionContainerProvider');
    }
    return context;
};