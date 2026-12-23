import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@crops-care/scan-history-v1';
const MAX_RECORDS = 30;

export type ScanRecord = {
  id: string;
  createdAt: number;
  imageUri: string;
  modelLabel: string;
  confidence: number;
  symptoms: string;
  diseaseId?: string;
};

type NewScan = Omit<ScanRecord, 'id' | 'createdAt'>;

type ScanHistoryValue = {
  history: ScanRecord[];
  isLoaded: boolean;
  addScan: (scan: NewScan) => void;
  clearHistory: () => void;
};

const ScanHistoryContext = createContext<ScanHistoryValue | undefined>(undefined);

export const ScanHistoryProvider = ({ children }: { children: ReactNode }) => {
  const [history, setHistory] = useState<ScanRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : [];
        if (active && Array.isArray(parsed)) {
          setHistory(
            parsed.filter(
              (item): item is ScanRecord =>
                item &&
                typeof item.id === 'string' &&
                typeof item.createdAt === 'number' &&
                typeof item.modelLabel === 'string',
            ),
          );
        }
      } catch (error) {
        console.warn('Could not read scan history:', error);
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const addScan = useCallback((scan: NewScan) => {
    const record: ScanRecord = {
      ...scan,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(),
    };
    setHistory((previous) => {
      const next = [record, ...previous].slice(0, MAX_RECORDS);
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((error) =>
        console.warn('Could not save scan history:', error),
      );
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    void AsyncStorage.removeItem(STORAGE_KEY).catch((error) =>
      console.warn('Could not clear scan history:', error),
    );
  }, []);

  const value = useMemo(
    () => ({ history, isLoaded, addScan, clearHistory }),
    [addScan, clearHistory, history, isLoaded],
  );

  return <ScanHistoryContext.Provider value={value}>{children}</ScanHistoryContext.Provider>;
};

export const useScanHistory = () => {
  const context = useContext(ScanHistoryContext);
  if (!context) {
    throw new Error('useScanHistory must be used within ScanHistoryProvider');
  }
  return context;
};
