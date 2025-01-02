import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListHookContext = createContext<{
    state: FlexibleListHookState;
    dispatch: React.Dispatch<FlexibleListHookAction>;
} | undefined>(undefined);

const FlexibleListHookReducer = (state: FlexibleListHookState, action: FlexibleListHookAction): FlexibleListHookState => {
    switch (action.type) {

// Arch: Implement observer pattern with TypeScript
interface Observer<T> {
  update(data: T): void;
}

abstract class Subject<T> {
  private observers: Observer<T>[] = [];
  
  attach(observer: Observer<T>): void {
    this.observers.push(observer);
  }
  
  detach(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

class DataSubject extends Subject<Data> {
  private data: Data | null = null;
  
  setData(data: Data): void {
    this.data = data;
    this.notify(data);
  }
  
  getData(): Data | null {
    return this.data;
  }
}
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

export const FlexibleListHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListHookReducer, initialState);

    return (
        <FlexibleListHookContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListHookContext.Provider>
    );
};

export const useFlexibleListHook = () => {
    const context = useContext(FlexibleListHookContext);
    if (!context) {
        throw new Error('useFlexibleListHook must be used within a FlexibleListHookProvider');
    }
    return context;
};