/*import React, { useEffect, useState } from 'react'
import Message from './Message.jsx';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';
import { useDispatch, useSelector } from 'react-redux';
import { setEmails } from '../redux/appSlice.js';



const Messages = () => {

    const { searchText, emails } = useSelector(store => store.appSlice);
    const [filterEmail, setFilterEmail] = useState(emails);
    const dispatch = useDispatch();



    useEffect(() => {
        const q = query(collection(db, "emails"), orderBy('createdAt', 'docs'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            
            const allEmails = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));

dispatch(setEmails(allEmails));
  });

return () => unsubscribe();// cleanup
}, []);

useEffect(() => {
    const filteredEmail = emails?.filter((email) => {
        return email?.subject?.toLowerCase().includes(searchText.toLowerCase()) || email?.to?.toLowerCase().includes(searchText.toLowerCase()) || email?.message?.toLowerCase().include(searchText.toLowerCase())
    })
    
    setFilterEmails(filteredEmail);

}, [searchText, emails]);

return (
    <div>
        {
            //tempEmails && tempEmails?.map((email) => <Message email={email} />)
            filterEmails && filterEmails?.map((email) => <Message key={email.id} email={email} />)

        }


    </div>
)
}

export default Messages */



import React, { useEffect, useState } from 'react';
import Message from './Message.jsx';
//import { collection,getDocs, onSnapshot, orderBy, query } from 'firebase/firestore';
import { collection, getDocs, onSnapshot, orderBy, query } from 'firebase/firestore';

import { db } from '../firebase';
import { useDispatch, useSelector } from 'react-redux';
import { setEmails } from '../redux/appSlice.js';

const Messages = () => {
  const { searchText, emails } = useSelector(store => store.app);
  const [filterEmails, setFilterEmails] = useState(emails);
  const dispatch = useDispatch();

  useEffect(() => {
    const q = query(collection(db, "emails"), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allEmails = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      dispatch(setEmails(allEmails));
    });

    return () => unsubscribe(); // Cleanup on unmount
  }, [dispatch]);

  useEffect(() => {
    const filteredEmail = emails?.filter((email) => {
      return (
        email?.subject?.toLowerCase().includes(searchText.toLowerCase()) ||
        email?.to?.toLowerCase().includes(searchText.toLowerCase()) ||
        email?.message?.toLowerCase().includes(searchText.toLowerCase())
      );
    });
    setFilterEmails(filteredEmail);
  }, [searchText, emails]);

  return (
    <div>
      {filterEmails.map((email) => <Message key={email.id} email={email} />)}
    </div>
  );
};

export default Messages;

