import React, { useState } from 'react'
import { RxCross2 } from 'react-icons/rx'
import { useDispatch, useSelector } from 'react-redux'
import { setOpen } from '../redux/appSlice'
import { addDoc, collection,serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
//import { setOpen } from '/src/redux/appSlice'; // Ensure the correct path and name


const SendEmail = () => {
    const [formData, setFormData] = useState({
        recipient: "",
        subject: "",
        message: ""

    });
    const {open} = useSelector(store => store.app);
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const submitHandler = async (e) => {
        e.preventDefault();
        await addDoc(collection(db,"emails"), {
            to:formData.recipient,
            subject:formData.subject,
            message:formData.message,
            createdAt:serverTimestamp(),
        })
        dispatch(setOpen(false));
        setFormData({
            recipient:"",
            subject:"",
            message:""
        });
    }




    return (
        <div className={`${open ? 'block' : 'hidden'} bg-white max-w-6xl shadow-xl shadow-slate-600 rounded-t-md`}>
            <div className='flex px-3 py-2 bg-[#F2F6Fc] justify-between rounded-t-md'>
                <h1>New message</h1>
                <div onClick={() => dispatch(setOpen(false))} className='p-2 rounded-full hover:bg-gray-200 cursor-pointer'>
                    <RxCross2  />
                </div>

            </div>
            <form onSubmit={submitHandler} className='flex flex-col p-3 gap-2'>
                <input onChange={changeEventHandler} value={formData.to} name="to" type="text" placeholder='To' className='outline-none pv-1' />
                <input onChange={changeEventHandler} value={formData.subject} name="subject" type="text" placeholder='Subject' className='outline-none pv-1' />
                <textarea onChange={changeEventHandler} value={formData.message} name="Message" cols={'30'} rows={'10'} className='outline-none py-1'></textarea>
                <button type='submit' className=' bg-[#085700] rounded-full w-fit px-4 text-white font-medium'>Send</button>

            </form>
        </div >
    )
}

export default SendEmail;
