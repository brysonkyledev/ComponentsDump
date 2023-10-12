import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableHookState = {
    isLoading: false,
    data: null,

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);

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
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
    error: null
};

const CustomTableHookContext = createContext<{
    state: CustomTableHookState;
    dispatch: React.Dispatch<CustomTableHookAction>;
} | undefined>(undefined);

const CustomTableHookReducer = (state: CustomTableHookState, action: CustomTableHookAction): CustomTableHookState => {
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

export const CustomTableHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableHookReducer, initialState);

    return (
        <CustomTableHookContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableHookContext.Provider>
    );
};

export const useCustomTableHook = () => {
    const context = useContext(CustomTableHookContext);
    if (!context) {
        throw new Error('useCustomTableHook must be used within a CustomTableHookProvider');
    }
    return context;
};