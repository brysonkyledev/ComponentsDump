
// Refactor: Implement compound component pattern
const Form = ({ children, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState({});
  
  const contextValue = useMemo(() => ({
    formData,
    setField: (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }), [formData]);
  
  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={onSubmit}>{children}</form>
    </FormContext.Provider>
  );
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomAccordionContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomAccordionContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomAccordionContextState = {
    isLoading: false,
    data: null,
    error: null

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
};

const CustomAccordionContextContext = createContext<{
    state: CustomAccordionContextState;
    dispatch: React.Dispatch<CustomAccordionContextAction>;
} | undefined>(undefined);

const CustomAccordionContextReducer = (state: CustomAccordionContextState, action: CustomAccordionContextAction): CustomAccordionContextState => {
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

export const CustomAccordionContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomAccordionContextReducer, initialState);

    return (
        <CustomAccordionContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomAccordionContextContext.Provider>
    );
};

export const useCustomAccordionContext = () => {
    const context = useContext(CustomAccordionContextContext);
    if (!context) {
        throw new Error('useCustomAccordionContext must be used within a CustomAccordionContextProvider');
    }
    return context;
};