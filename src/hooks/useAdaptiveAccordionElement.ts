import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCarouselViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCarouselViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCarouselViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCarouselViewContext = createContext<{
    state: ResponsiveCarouselViewState;
    dispatch: React.Dispatch<ResponsiveCarouselViewAction>;
} | undefined>(undefined);

const ResponsiveCarouselViewReducer = (state: ResponsiveCarouselViewState, action: ResponsiveCarouselViewAction): ResponsiveCarouselViewState => {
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

export const ResponsiveCarouselViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCarouselViewReducer, initialState);

    return (
        <ResponsiveCarouselViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCarouselViewContext.Provider>
    );
};

export const useResponsiveCarouselView = () => {
    const context = useContext(ResponsiveCarouselViewContext);
    if (!context) {
        throw new Error('useResponsiveCarouselView must be used within a ResponsiveCarouselViewProvider');
    }
    return context;
};