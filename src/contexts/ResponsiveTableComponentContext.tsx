import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveFormContainerState {
    isLoading: boolean;

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
    data: any;
    error: string | null;
}

interface AdaptiveFormContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveFormContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveFormContainerContext = createContext<{
    state: AdaptiveFormContainerState;
    dispatch: React.Dispatch<AdaptiveFormContainerAction>;
} | undefined>(undefined);

const AdaptiveFormContainerReducer = (state: AdaptiveFormContainerState, action: AdaptiveFormContainerAction): AdaptiveFormContainerState => {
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

export const AdaptiveFormContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveFormContainerReducer, initialState);

    return (
        <AdaptiveFormContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveFormContainerContext.Provider>
    );
};

export const useAdaptiveFormContainer = () => {
    const context = useContext(AdaptiveFormContainerContext);
    if (!context) {
        throw new Error('useAdaptiveFormContainer must be used within a AdaptiveFormContainerProvider');
    }
    return context;
};