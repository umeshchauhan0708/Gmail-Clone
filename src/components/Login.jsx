/*import React from 'react';
import { signInWithPopup } from 'firebase/auth';
//import { auth, provider } from '../firebase'; 

import { getauth, GoogleAuthprovider } from '../firebase';
import GoogleButton from 'react-google-button';


//import GoogleButton from 'react-google-button';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/appSlice';
import { GoogleAuthProvider } from 'firebase/auth/web-extension';

const Login = () => {
    const dispatch = useDispatch();

    const signInWithGoogle = async () => {
        try {
            // Pass both auth and provider to signInWithPopup
           const auth = getAuth();
           const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            
            // Dispatch the result of the sign-in to the Redux store
            dispatch(setAuthUser({
                displayName: result.user.displayName,
                email: result.user.email,
                photoURL: result.user.photoURL
            }));
        } catch (error) {
           console.error("Error during sign-in:",error.message);
           console.log(error);
        }
    }

    return (
        <div className='w-screen h-screen flex items-center justify-center bg-gray-200'>
            <div className='p-8 bg-white flex flex-col gap-3 rounded-md'>
                <h1 className='text-center text-xl font-medium mb-5'>LOGIN</h1>
                <GoogleButton onClick={signInWithGoogle} />
                <button onClick={handleGoogleSignIn}>Sign in with Google</button>
            </div>
        </div>
    );
}


export default Login */

import React from 'react';
import { signInWithPopup, getAuth, GoogleAuthProvider } from 'firebase/auth';  // Fixed imports
import GoogleButton from 'react-google-button';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/appSlice';

const Login = () => {
    const dispatch = useDispatch();

    const signInWithGoogle = async () => {
        try {
            // Pass both auth and provider to signInWithPopup
            const auth = getAuth();  // Fixed call
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            
            // Dispatch the result of the sign-in to the Redux store
            dispatch(setAuthUser({
                displayName: result.user.displayName,
                email: result.user.email,
                photoURL: result.user.photoURL
            }));
        } catch (error) {
           console.error("Error during sign-in:", error.message);
        }
    };

    return (
        <div className='w-screen h-screen flex items-center justify-center bg-gray-200'>
            <div className='p-8 bg-white flex flex-col gap-3 rounded-md'>
                <h1 className='text-center text-xl font-medium mb-5'>LOGIN</h1>
                <GoogleButton onClick={signInWithGoogle} />  {/* Sign-in button */}
            </div>
        </div>
    );
}

export default Login;

