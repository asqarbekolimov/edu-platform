import { initializeApp } from 'firebase/app'
import { getStorage, ref } from 'firebase/storage'
import { v4 as uuidv4 } from 'uuid'

const firebaseConfig = {
	apiKey: 'AIzaSyDaqfagEZc9H_A-_Ulrg5xLxD86bfI_fVU',
	authDomain: 'praktikum-51961.firebaseapp.com',
	projectId: 'praktikum-51961',
	storageBucket: 'praktikum-51961.appspot.com',
	messagingSenderId: '451532272618',
	appId: '1:451532272618:web:a50f3e6537ce28dd74f893',
}

const app = initializeApp(firebaseConfig)
const storage = getStorage(app)

const courseStorageRefs = ref(storage, `/praktikum/course/${uuidv4()}`)

export { storage, courseStorageRefs }
