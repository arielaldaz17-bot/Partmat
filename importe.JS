import { auth, db, doc, setDoc } from "./firebase.js";

export function actualizarPuntosFirebase(puntos) {
    const user = auth.currentUser;
    if(user){
        const userRef = doc(db, "usuarios", user.uid);
        setDoc(userRef, { puntos: puntos }, { merge: true })
        .then(() => console.log("Puntos guardados en Firestore"))
        .catch(err => console.error("Error guardando puntos:", err));
    }
}