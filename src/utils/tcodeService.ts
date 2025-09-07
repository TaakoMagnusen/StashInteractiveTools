let socket: WebSocket | null = null;
let statusChangeCallback: ((isConnected: boolean) => void) | null = null;

export const connect = (address: string, onStatusChange?: (isConnected: boolean) => void) => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    console.log('Already connected to T-Code device.');
    if (onStatusChange) onStatusChange(true);
    return;
  }

  if (onStatusChange) {
    statusChangeCallback = onStatusChange;
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  socket = new WebSocket(`${protocol}//${address}/ws`);

  socket.onopen = () => {
    console.log('Connected to T-Code device.');
    if (statusChangeCallback) statusChangeCallback(true);
  };

  socket.onmessage = (event) => {
    console.log(`Received message from T-Code device: ${event.data}`);
  };

  socket.onclose = () => {
    console.log('Disconnected from T-Code device.');
    socket = null;
    if (statusChangeCallback) statusChangeCallback(false);
  };

  socket.onerror = (error) => {
    console.error('T-Code device connection error:', error);
    if (statusChangeCallback) statusChangeCallback(false);
  };
};

export const disconnect = () => {
  if (socket) {
    socket.close();
  }
};

export const sendCommand = (command: string) => {
  if (!socket) {
    console.warn('Not connected to T-Code device. Cannot send command.');
    return;
  }

  switch (socket.readyState) {
    case WebSocket.OPEN:
      socket.send(command);
      break;
    case WebSocket.CONNECTING:
      console.warn(
        'T-Code device connection is still establishing. Command will not be sent.',
      );
      break;
    case WebSocket.CLOSING:
      console.warn(
        'T-Code device connection is closing. Command will not be sent.',
      );
      break;
    case WebSocket.CLOSED:
      console.warn('T-Code device connection is closed. Cannot send command.');
      break;
    default:
      console.warn(
        'Unknown T-Code device connection state. Cannot send command.',
      );
      break;
  }
};
