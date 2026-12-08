import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { io, type Socket } from 'socket.io-client';
import { appActions } from '../store/AppStore';

/**
 * Conexión Socket.IO con el backend de la ciudad.
 *
 * El backend es opcional: si `/api/health` no responde, la ciudad sigue
 * funcionando en modo local y reintenta la conexión cada 15 segundos.
 */

export interface CityEvent {
  event: string;
  payload: unknown;
  at: number;
}

interface SocketValue {
  connected: boolean;
  lastEvent: CityEvent | null;
  emit: (event: string, payload?: unknown) => void;
}

const HEALTH_URL = '/health';
const RETRY_MS = 15000;
const CITY_EVENTS = ['system_status_update', 'system_analytics', 'city_update'];

const SocketContext = createContext<SocketValue | null>(null);

export const SocketProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [lastEvent, setLastEvent] = useState<CityEvent | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    let cancelled = false;
    let retryTimer: number | undefined;
    let socket: Socket | null = null;

    const connect = async () => {
      try {
        const response = await fetch(HEALTH_URL, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error(`health ${response.status}`);
        if (cancelled) return;

        socket = io({ path: '/socket.io', transports: ['websocket', 'polling'] });
        socketRef.current = socket;

        socket.on('connect', () => {
          setConnected(true);
          appActions.setConnection('conectado');
          socket?.emit('join_city', { city_id: 'ciudad-robot' });
        });

        socket.on('disconnect', () => {
          setConnected(false);
          appActions.setConnection('offline');
        });

        CITY_EVENTS.forEach((event) => {
          socket?.on(event, (payload: unknown) => {
            setLastEvent({ event, payload, at: Date.now() });
          });
        });
      } catch {
        if (cancelled) return;
        setConnected(false);
        appActions.setConnection('offline');
        retryTimer = window.setTimeout(connect, RETRY_MS);
      }
    };

    connect();

    return () => {
      cancelled = true;
      if (retryTimer) window.clearTimeout(retryTimer);
      socket?.disconnect();
      socketRef.current = null;
    };
  }, []);

  const emit = useCallback((event: string, payload?: unknown) => {
    socketRef.current?.emit(event, payload);
  }, []);

  const value = useMemo<SocketValue>(() => ({ connected, lastEvent, emit }), [connected, lastEvent, emit]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) throw new Error('useSocket debe usarse dentro de SocketProvider');
  return context;
};
