import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedCarouselHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedCarouselHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedCarouselHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedCarouselHookContext = createContext<{
    state: AdvancedCarouselHookState;
    dispatch: React.Dispatch<AdvancedCarouselHookAction>;
} | undefined>(undefined);

const AdvancedCarouselHookReducer = (state: AdvancedCarouselHookState, action: AdvancedCarouselHookAction): AdvancedCarouselHookState => {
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

export const AdvancedCarouselHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedCarouselHookReducer, initialState);

    return (
        <AdvancedCarouselHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedCarouselHookContext.Provider>
    );
};

export const useAdvancedCarouselHook = () => {
    const context = useContext(AdvancedCarouselHookContext);
    if (!context) {
        throw new Error('useAdvancedCarouselHook must be used within a AdvancedCarouselHookProvider');
    }
    return context;
};