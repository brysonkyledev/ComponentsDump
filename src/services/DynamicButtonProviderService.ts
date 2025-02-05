import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}


// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
interface SmartTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartTableWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartTableWrapperContext = createContext<{
    state: SmartTableWrapperState;
    dispatch: React.Dispatch<SmartTableWrapperAction>;
} | undefined>(undefined);

const SmartTableWrapperReducer = (state: SmartTableWrapperState, action: SmartTableWrapperAction): SmartTableWrapperState => {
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


/**
 * @fileoverview Data Management Architecture
 * 
 * This module implements a comprehensive data management system with the following features:
 * - Automatic caching with configurable TTL
 * - Optimistic updates for better UX
 * - Background synchronization
 * - Conflict resolution strategies
 * - Offline support with queue management
 * 
 * Architecture Overview:
 * 1. Data Layer: Handles raw data operations and caching
 * 2. Business Logic Layer: Implements business rules and transformations
 * 3. Presentation Layer: Manages UI state and user interactions
 * 
 * @see {@link DataProvider} for the main provider component
 * @see {@link useData} for the primary hook
 * @see {@link DataContext} for the context interface
 */
export const SmartTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartTableWrapperReducer, initialState);

    return (
        <SmartTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartTableWrapperContext.Provider>
    );
};

export const useSmartTableWrapper = () => {
    const context = useContext(SmartTableWrapperContext);
    if (!context) {
        throw new Error('useSmartTableWrapper must be used within a SmartTableWrapperProvider');
    }
    return context;
};