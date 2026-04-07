import { createBrowserRouter, RouterProvider } from 'react-router-dom';
//import './App.css'
import Sidebar from './components/Sidebar';
import Navbar from './components/shared/Navbar';
import Inbox from './components/Inbox';
import Mail from './components/Mail';
import Body from './components/Body';
import SendEmail from './components/SendEmail';
import Login from './components/Login';
import { useDispatch,useSelector } from 'react-redux';
import { useEffect } from 'react';
import { auth } from './firebase';
import { setAuthUser } from './redux/appSlice';



const router = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <Inbox />
      },
      {
        path: "/mail/:id",
        element: <Mail />
      },
    ],
  },
]);




function App() {


  //const {user} = useSelector((store)=>store.appslice);
  const { authUser } = useSelector((store) => store.app);
  const dispatch = useDispatch();

  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      if (user) {
        dispatch(setAuthUser({
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL
        }))
      }
    })
  })

  return (
    <div className='bg-[#F6F8FC] h-screen w-screen overflow-hidden'>
      {
        !authUser ? (
          <Login />
        ) : (
          <>
            <Navbar />
            <RouterProvider router={router} />
            <Sidebar />

            <div className='absolute w-[30%] bottom-0 right-20 z-10'>
              <SendEmail />
            </div>


          </>
        )
      }



    </div>
  )
}

export default App
