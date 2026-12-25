import { Link } from 'react-router-dom';
import useBookingReturn from './useBookingReturn';
import SignUpForm from '../components/SignUpForm';

const SignUp = () => {
  const { suffix } = useBookingReturn();
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-base-200 px-4 py-8">
      <div className="w-full max-w-md bg-base-100 text-base-content p-6 sm:p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">
          Create your CycleAway account
        </h1>
        <SignUpForm />
        <p className="text-sm text-center mt-4 ">
          Already have an account?{' '}
          <Link to={'/login' + suffix} className="text-primary underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
