/**
 * @param {{available: boolean}} book
 * @returns {Promise<boolean>}
 */
export function consultarDisponibilidade(book) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available), 800 + Math.random() * 600);
  });
}

export function demonstrarEventLoop() {
  setTimeout(() => console.log("macrotask"), 0); 
  Promise.resolve().then(() => console.log("microtask"));
  console.log("sincrono"); 
}