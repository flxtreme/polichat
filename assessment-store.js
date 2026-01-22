// assessment-store.js - Store assessment results in IndexedDB
import { openPolichatDB, STORE_ASSESSMENTS } from './indexeddb.js';

export async function saveAssessment(userId, data) {
  const db = await openPolichatDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_ASSESSMENTS, 'readwrite');
    const store = tx.objectStore(STORE_ASSESSMENTS);
    const req = store.add({ userId, data, createdAt: new Date().toISOString() });
    req.onsuccess = () => resolve(req.result);
    req.onerror = (e) => reject(e.target.error);
  });
}
