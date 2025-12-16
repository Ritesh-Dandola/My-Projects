// Firebase configuration - replace with your own Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyCGmETwPXIoxzfHhd35PJ43lqUZu4ibJA4",
  authDomain: "gym-management-system-6cd64.firebaseapp.com",
  projectId: "gym-management-system-6cd64",
  storageBucket: "gym-management-system-6cd64.appspot.com",
  messagingSenderId: "389502036649",
  appId: "1:389502036649:web:26d52700d83531e479d7b8",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

const loginForm = document.getElementById('loginForm');
const messageElement = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const role = document.getElementById('role').value;

  messageElement.textContent = '';

  if (!role) {
    messageElement.textContent = 'Please select a role.';
    return;
  }

  try {
    // Sign in user
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // Fetch user role from Firestore (assume a collection 'users' with document id = user.uid)
    const userDoc = await db.collection('users').doc(user.uid).get();

    if (!userDoc.exists) {
      messageElement.textContent = 'User data not found. Contact admin.';
      await auth.signOut();
      return;
    }

    const userData = userDoc.data();

    // Check if role matches
    if (userData.role !== role) {
      messageElement.textContent = `This account is not registered as ${role}.`;
      await auth.signOut();
      return;
    }

    // Redirect based on role
    if (role === 'admin') {
      window.location.href = 'admin_dashboard.html'; // Admin dashboard page
    } else if (role === 'member') {
      window.location.href = 'member_dashboard.html'; // Member dashboard page
    }

  } catch (error) {
    messageElement.textContent = `Login failed: ${error.message}`;
  }
});
