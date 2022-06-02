import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

// Refactor: Extract custom hook for complex logic
const useDataManager = (initialData: Data[]) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const updateData = useCallback(async (updates: Partial<Data>[]) => {
    setLoading(true);
    try {
      const result = await api.updateData(updates);
      setData(result);
    } catch (err) {

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { data, loading, error, updateData };
};

const initialState: ResponsiveDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownProviderContext = createContext<{
    state: ResponsiveDropdownProviderState;
    dispatch: React.Dispatch<ResponsiveDropdownProviderAction>;
} | undefined>(undefined);

const ResponsiveDropdownProviderReducer = (state: ResponsiveDropdownProviderState, action: ResponsiveDropdownProviderAction): ResponsiveDropdownProviderState => {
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

/**
 * Custom hook for managing complex data operations with caching and error handling
 * @template T - The type of data being managed
 * @param {string} key - Unique identifier for the data
 * @param {() => Promise<T>} fetcher - Function to fetch the data
 * @param {CacheOptions} options - Configuration options for caching and error handling
 * @returns {UseDataResult<T>} Object containing data, loading state, error state, and operations
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useData(
 *   "user-profile",
 *   () => api.getUserProfile(userId),
 *   { staleTime: 5 * 60 * 1000, retryCount: 3 }
 * );
 * ```
 */
    }
};

export const ResponsiveDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownProviderReducer, initialState);

    return (
        <ResponsiveDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownProviderContext.Provider>
    );
};

export const useResponsiveDropdownProvider = () => {
    const context = useContext(ResponsiveDropdownProviderContext);
    if (!context) {
        throw new Error('useResponsiveDropdownProvider must be used within a ResponsiveDropdownProviderProvider');
    }
    return context;
};