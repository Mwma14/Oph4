import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  return (
    <LoginForm
      onLogin={(email, password) => console.log(`Login: ${email}`)}
      onGoogleLogin={() => console.log('Google login clicked')}
      onSignUp={() => console.log('Sign up clicked')}
      onForgotPassword={() => console.log('Forgot password clicked')}
    />
  );
}