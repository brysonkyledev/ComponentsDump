import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveListHookState {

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
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveListHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveListHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveListHookContext = createContext<{
    state: InteractiveListHookState;
    dispatch: React.Dispatch<InteractiveListHookAction>;

// Style: Implement complex animations with Framer Motion
const AnimatedComponent = motion.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 12px;
`;

const AnimatedContainer = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <AnimatePresence>
      {isVisible && (
        <AnimatedComponent
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      )}
    </AnimatePresence>
  );
};
} | undefined>(undefined);

const InteractiveListHookReducer = (state: InteractiveListHookState, action: InteractiveListHookAction): InteractiveListHookState => {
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

// Feat: Implement real-time collaboration with WebSocket
class CollaborationManager {
  private socket: WebSocket;
  private documentId: string;
  private userId: string;
  private operations: Operation[] = [];
  
  constructor(documentId: string, userId: string) {
    this.documentId = documentId;
    this.userId = userId;
    this.socket = new WebSocket(`ws://localhost:8080/collaborate/${documentId}`);
    this.setupEventListeners();
  }
  
  private setupEventListeners() {
    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.handleRemoteOperation(data);
    };
    
    this.socket.onopen = () => {
      this.sendJoinMessage();
    };
  }
  
  private handleRemoteOperation(operation: Operation) {
    if (operation.userId !== this.userId) {
      this.applyOperation(operation);
      this.notifyCollaborators(operation);
    }
  }
  
  public applyLocalOperation(operation: Operation) {
    this.operations.push(operation);
    this.socket.send(JSON.stringify({
      type: "operation",
      documentId: this.documentId,
      userId: this.userId,
      operation
    }));
  }
}
            return state;
    }
};

export const InteractiveListHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveListHookReducer, initialState);

    return (
        <InteractiveListHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveListHookContext.Provider>
    );
};

export const useInteractiveListHook = () => {
    const context = useContext(InteractiveListHookContext);
    if (!context) {
        throw new Error('useInteractiveListHook must be used within a InteractiveListHookProvider');
    }
    return context;
};