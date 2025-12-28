import { db, doc, addDoc, collection, setDoc, getDoc, getDocs } from "./firebase.js"

const addBtnAuto = document.getElementById('addBtnAuto')
const addBtnManual = document.getElementById('addBtnManual')
const getBtn = document.getElementById('getBtn')
const info1 = document.getElementById('info1')
const info2 = document.getElementById('info2')
const info3 = document.getElementById('info3')

addBtnAuto.onclick = async () => {
    const valAuto = document.getElementById('valAuto').value

    if (!valAuto) {
        info1.textContent = 'Please enter a value';
        return;
    }
    
    try {
        const docRef = await addDoc(collection(db, "cities"), {
            value: valAuto,
            createdAt: Date.now()
        });
        info1.textContent = 'Data added successfully'
        console.log(docRef);
    } catch (error) {
        info1.textContent = 'Error: '+error.message
    }
}

addBtnManual.onclick = async () => {
    const valManual = document.getElementById('valManual').value
    const manualId = document.getElementById('manualId').value.trim()

    if (!manualId) {
        info2.textContent = 'Please enter a id';
        return;
    }

    try {
        const docRef2 = await setDoc(doc(db, "countries", manualId), {
            value: valManual,
            createdAt: Date.now()
        })
        info2.textContent = 'Data added successfully'
        console.log(docRef2);
    } catch (error) {
        info2.textContent = 'Error: '+error.message
    }
}




