import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_aVITE_piKey,
  authDomain: import.meta.env.VITE_authDVITE_omn,
  projectId: import.meta.env.VITE_projVITE_ectId,
  storageBucket: import.meta.env.VITE_storageBVITE_ucket, 
  messagingSenderId: import.meta.env.VITE_messagingSenVITE_derId,
  appId: import.meta.env.VITE_appId
};

export const app = initializeApp(firebaseConfig);

