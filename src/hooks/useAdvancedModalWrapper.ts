import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartDropdownWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartDropdownWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartDropdownWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartDropdownWrapperContext = createContext<{
    state: SmartDropdownWrapperState;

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
    dispatch: React.Dispatch<SmartDropdownWrapperAction>;
} | undefined>(undefined);

const SmartDropdownWrapperReducer = (state: SmartDropdownWrapperState, action: SmartDropdownWrapperAction): SmartDropdownWrapperState => {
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

export const SmartDropdownWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartDropdownWrapperReducer, initialState);

    return (
        <SmartDropdownWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartDropdownWrapperContext.Provider>
    );
};

export const useSmartDropdownWrapper = () => {
    const context = useContext(SmartDropdownWrapperContext);
    if (!context) {
        throw new Error('useSmartDropdownWrapper must be used within a SmartDropdownWrapperProvider');
    }
    return context;
};