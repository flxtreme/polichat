// comment-store.js - Store comments/reflections in IndexedDB
import { openPolichatDB, STORE_COMMENTS } from './indexeddb.js';

export async function saveComment(userId, name, message) {
  const db = await openPolichatDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_COMMENTS, 'readwrite');
    const store = tx.objectStore(STORE_COMMENTS);
    const req = store.add({ userId, name, message, createdAt: new Date().toISOString() });
    req.onsuccess = () => resolve(req.result);
    req.onerror = (e) => reject(e.target.error);
  });
}
