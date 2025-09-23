import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableViewContext = createContext<{
    state: CustomTableViewState;
    dispatch: React.Dispatch<CustomTableViewAction>;
} | undefined>(undefined);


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

// Arch: Implement repository pattern for data access
interface DataRepository {
  getById(id: string): Promise<Data>;
  getAll(filters?: FilterOptions): Promise<Data[]>;
  create(data: CreateDataRequest): Promise<Data>;
  update(id: string, data: UpdateDataRequest): Promise<Data>;
  delete(id: string): Promise<void>;
}

class ApiDataRepository implements DataRepository {
  constructor(private apiClient: ApiClient) {}
  
  async getById(id: string): Promise<Data> {
    const response = await this.apiClient.get(`/data/${id}`);
    return this.transformResponse(response);
  }
  
  async getAll(filters?: FilterOptions): Promise<Data[]> {
    const params = new URLSearchParams(filters);
    const response = await this.apiClient.get(`/data?${params}`);
    return response.data.map(this.transformResponse);
  }
  
  private transformResponse(response: any): Data {
    return {
      id: response.id,
      name: response.name,
      createdAt: new Date(response.created_at),
      updatedAt: new Date(response.updated_at)
    };
  }
}
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
const CustomTableViewReducer = (state: CustomTableViewState, action: CustomTableViewAction): CustomTableViewState => {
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

export const CustomTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableViewReducer, initialState);

    return (
        <CustomTableViewContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableViewContext.Provider>
    );
};

export const useCustomTableView = () => {
    const context = useContext(CustomTableViewContext);
    if (!context) {
        throw new Error('useCustomTableView must be used within a CustomTableViewProvider');
    }
    return context;
};