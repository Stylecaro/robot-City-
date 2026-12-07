import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SocketContext = createContext<Socket | null>(null);

/**
 * Mantiene una conexión con el backend de la ciudad.
 * Si el backend no está disponible la interfaz sigue funcionando
 * con la simulación local del store.
 */
export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const connection = io({
      path: '/socket.io',
      reconnectionAttempts: 2,
      timeout: 4000,
    });

    connection.on('connect', () => connection.emit('join_city', { room: 'main' }));
    setSocket(connection);

    return () => {
      connection.disconnect();
    };
  }, []);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
