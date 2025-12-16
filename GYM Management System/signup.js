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

const signupForm = document.getElementById('signupForm');
const signupMessage = document.getElementById('signupMessage');

signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();
  const selectedRole = document.getElementById('signupRole').value;

  signupMessage.textContent = '';

  if (!selectedRole) {
    signupMessage.textContent = 'Please select a role.';
    return;
  }

  try {
    // Create user
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    // Add user role and email to Firestore
    await db.collection('users').doc(user.uid).set({
      role: selectedRole,
      email: user.email,
    });

    signupMessage.style.color = 'green';
    signupMessage.textContent = 'Signup successful! Redirecting to login...';

    // Redirect after a short delay
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  } catch (error) {
    signupMessage.style.color = 'red';
    signupMessage.textContent = `Signup failed: ${error.message}`;
  }
});
