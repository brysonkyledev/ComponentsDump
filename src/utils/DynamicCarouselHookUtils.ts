import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveMenuHookContext = createContext<{
    state: InteractiveMenuHookState;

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
    dispatch: React.Dispatch<InteractiveMenuHookAction>;
} | undefined>(undefined);

const InteractiveMenuHookReducer = (state: InteractiveMenuHookState, action: InteractiveMenuHookAction): InteractiveMenuHookState => {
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

export const InteractiveMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveMenuHookReducer, initialState);

    return (
        <InteractiveMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveMenuHookContext.Provider>
    );
};

export const useInteractiveMenuHook = () => {
    const context = useContext(InteractiveMenuHookContext);
    if (!context) {
        throw new Error('useInteractiveMenuHook must be used within a InteractiveMenuHookProvider');
    }
    return context;
};