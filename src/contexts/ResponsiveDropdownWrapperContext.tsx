import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicMenuProviderState {

// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
    isLoading: boolean;

// Arch: Implement strategy pattern for different algorithms
interface SortingStrategy {
  sort<T>(array: T[]): T[];
}

class QuickSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const pivot = array[Math.floor(array.length / 2)];
    const left = array.filter(item => item < pivot);
    const right = array.filter(item => item > pivot);
    
    return [...this.sort(left), pivot, ...this.sort(right)];
  }
}

class MergeSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const mid = Math.floor(array.length / 2);
    const left = this.sort(array.slice(0, mid));
    const right = this.sort(array.slice(mid));
    
    return this.merge(left, right);
  }
  
  private merge<T>(left: T[], right: T[]): T[] {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    
    return result.concat(left.slice(i), right.slice(j));
  }
}
    data: any;
    error: string | null;
}

interface DynamicMenuProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicMenuProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicMenuProviderContext = createContext<{
    state: DynamicMenuProviderState;
    dispatch: React.Dispatch<DynamicMenuProviderAction>;
} | undefined>(undefined);

const DynamicMenuProviderReducer = (state: DynamicMenuProviderState, action: DynamicMenuProviderAction): DynamicMenuProviderState => {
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

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
            return state;
    }
};

export const DynamicMenuProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicMenuProviderReducer, initialState);

    return (
        <DynamicMenuProviderContext.Provider value={ state, dispatch }>
            {children}
        </DynamicMenuProviderContext.Provider>
    );
};

export const useDynamicMenuProvider = () => {
    const context = useContext(DynamicMenuProviderContext);
    if (!context) {
        throw new Error('useDynamicMenuProvider must be used within a DynamicMenuProviderProvider');
    }
    return context;
};