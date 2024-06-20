import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveDropdownProviderContext = createContext<{
    state: AdaptiveDropdownProviderState;
    dispatch: React.Dispatch<AdaptiveDropdownProviderAction>;
} | undefined>(undefined);

const AdaptiveDropdownProviderReducer = (state: AdaptiveDropdownProviderState, action: AdaptiveDropdownProviderAction): AdaptiveDropdownProviderState => {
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

export const AdaptiveDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveDropdownProviderReducer, initialState);

    return (

// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  

// Refactor: Implement virtualization for large lists
const VirtualizedList = ({ items, itemHeight, containerHeight }: VirtualizedListProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(startIndex + Math.ceil(containerHeight / itemHeight), items.length);
    return items.slice(startIndex, endIndex);
  }, [scrollTop, itemHeight, containerHeight, items]);
  
  return (
    <div ref={containerRef} style={{ height: containerHeight, overflow: "auto" }}>
      <div style={{ height: items.length * itemHeight }}>
        {visibleItems.map((item, index) => (
          <div key={item.id} style={{ position: "absolute", top: (startIndex + index) * itemHeight }}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
        <AdaptiveDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveDropdownProviderContext.Provider>
    );
};

export const useAdaptiveDropdownProvider = () => {
    const context = useContext(AdaptiveDropdownProviderContext);
    if (!context) {
        throw new Error('useAdaptiveDropdownProvider must be used within a AdaptiveDropdownProviderProvider');
    }
    return context;
};