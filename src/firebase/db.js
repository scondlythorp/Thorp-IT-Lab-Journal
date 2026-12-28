import { db, isFirebaseConfigured } from './firebase';

const notConfiguredError = () =>
  Promise.reject(
    new Error('Firebase is not configured. Copy .env.example to .env and add your Firebase settings.'),
  );

// Create
export const createNote = (title, content) => {
  if (!db) {
    return notConfiguredError();
  }
  const id = db
    .ref()
    .child('notes')
    .push().key;

  return db.ref('notes').push({ id, title, content });
};

// Read
export const getNotes = cb => {
  if (!db) {
    cb(null);
    return;
  }
  db.ref('notes').on('value', cb);
};

// Update
export const updateNote = (id, title = '', content = '', cb) => {
  if (!db) {
    return notConfiguredError();
  }
  return db
    .ref('notes')
    .orderByChild('id')
    .equalTo(id)
    .once('value')
    .then(function(snapshot) {
      snapshot.forEach(function(childSnapshot) {
        db.ref('notes')
          .child(childSnapshot.key)
          .update({ title, content });
      });

      if (cb) {
        cb();
      }
    });
};

// Delete
export const deleteNote = id => {
  if (!db) {
    return notConfiguredError();
  }
  return db
    .ref('notes')
    .orderByChild('id')
    .equalTo(id)
    .once('value')
    .then(function(snapshot) {
      snapshot.forEach(function(childSnapshot) {
        db.ref('notes')
          .child(childSnapshot.key)
          .remove();
      });
    });
};

export { isFirebaseConfigured };
