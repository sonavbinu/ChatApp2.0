// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyBZcOs3OsBvvwnM_NSJXwRfQO11kknyNhU',
  authDomain: 'chat-app-d39b0.firebaseapp.com',
  databaseURL:
    'https://chat-app-d39b0-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'chat-app-d39b0',
  storageBucket: 'chat-app-d39b0.firebasestorage.app',
  messagingSenderId: '868365190439',
  appId: '1:868365190439:web:be9c67facb8196656e1502',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
