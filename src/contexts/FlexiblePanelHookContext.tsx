import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};

interface AdaptiveCarouselProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveCarouselProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveCarouselProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveCarouselProviderContext = createContext<{
    state: AdaptiveCarouselProviderState;
    dispatch: React.Dispatch<AdaptiveCarouselProviderAction>;
} | undefined>(undefined);

const AdaptiveCarouselProviderReducer = (state: AdaptiveCarouselProviderState, action: AdaptiveCarouselProviderAction): AdaptiveCarouselProviderState => {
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

export const AdaptiveCarouselProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveCarouselProviderReducer, initialState);


// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
    return (
        <AdaptiveCarouselProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveCarouselProviderContext.Provider>
    );
};

export const useAdaptiveCarouselProvider = () => {
    const context = useContext(AdaptiveCarouselProviderContext);
    if (!context) {
        throw new Error('useAdaptiveCarouselProvider must be used within a AdaptiveCarouselProviderProvider');
    }
    return context;
};