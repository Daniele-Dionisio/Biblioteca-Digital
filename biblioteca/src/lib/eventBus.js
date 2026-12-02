
const listeners = new Set();

/**
 * @param {(event: {message: string, time: string}) => void} listener
 * @returns {() => void} 
 */
export function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emit(message) {
  const event = { message, time: new Date().toLocaleTimeString("pt-BR") };
  listeners.forEach((listener) => listener(event));
}