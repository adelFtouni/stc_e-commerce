import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useState } from 'react';

interface UserProfile {
  name: string;
  email: string;
  picture: string;
}

const GoogleLoginButton = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  const onSuccess = (credentialResponse: any) => {
    // Decode the ID token
    const decoded: UserProfile = jwtDecode(credentialResponse.credential);
    setUser(decoded);
    console.log('Login Success:', decoded);
    // You can also send this token to your backend for verification and session management
  };

  const onError = () => {
    console.log('Login Failed');
  };

  const handleLogout = () => {
    googleLogout(); // Helper function to clear Google's session cookie
    setUser(null);
    console.log('Logged out');
  };

  if (user) {
    return (
      <div>
        <h4>Welcome, {user.name} 👋</h4>
        <img src={user.picture} alt="profile" />
        <p>Email: {user.email}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <GoogleLogin
      onSuccess={onSuccess}
      onError={onError}
      useOneTap // Optional: enable Google's one-tap sign-in prompt
    />
  );
};

export default GoogleLoginButton;
