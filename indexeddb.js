// indexeddb.js - IndexedDB setup for PoliChat

const DB_NAME = 'polichatDB';
const DB_VERSION = 3;

const STORE_USERS = 'userstbl';
const STORE_ASSESSMENTS = 'assessments';
const STORE_COMMENTS = 'comments';

function openPolichatDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = function (event) {
      const db = event.target.result;
      // Users table
      if (!db.objectStoreNames.contains(STORE_USERS)) {
        const users = db.createObjectStore(STORE_USERS, { keyPath: 'id', autoIncrement: true });
        users.createIndex('email', 'email', { unique: true });
        users.createIndex('name', 'name', { unique: false });
        users.createIndex('createdAt', 'createdAt', { unique: false });
      }
      // Assessments table
      if (!db.objectStoreNames.contains(STORE_ASSESSMENTS)) {
        const assessments = db.createObjectStore(STORE_ASSESSMENTS, { keyPath: 'id', autoIncrement: true });
        assessments.createIndex('userId', 'userId', { unique: false });
      }
      // Comments table
      if (!db.objectStoreNames.contains(STORE_COMMENTS)) {
        const comments = db.createObjectStore(STORE_COMMENTS, { keyPath: 'id', autoIncrement: true });
        comments.createIndex('userId', 'userId', { unique: false });
        comments.createIndex('name', 'name', { unique: false });
      }
    };

    request.onsuccess = function (event) {
      resolve(event.target.result);
    };
    request.onerror = function (event) {
      reject(event.target.error);
    };
  });
}

export { openPolichatDB, STORE_USERS, STORE_ASSESSMENTS, STORE_COMMENTS };
