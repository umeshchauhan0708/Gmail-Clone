import React, {useState} from 'react'
import { LuPencil } from 'react-icons/lu'
import { MdOutlineDrafts, MdOutlineWatchLater, MdOutlineKeyboardArrowDown } from 'react-icons/md'
import { IoMdStar } from 'react-icons/io'
import { TbSend2 } from 'react-icons/tb'
import { useDispatch } from 'react-redux'
import { setOpen } from '../redux/appSlice'


const SidebarItems = [
  {
    icon: <LuPencil size={'24px'} />,
    text: "Inbox"
  },
  {
    icon: <IoMdStar size={'24px'} />,
    text: "Starred"
  },
  {
    icon: <MdOutlineWatchLater size={'24px'} />,
    text: "Snoozed"
  },
  {
    icon: <TbSend2 size={'24px'} />,
    text: "Sent"
  },
  {
    icon: <MdOutlineDrafts size={'24px'} />,
    text: "Drafts"
  },
  {
    icon: <MdOutlineKeyboardArrowDown size={'24px'} />,
    text: "More"
  },
];

const Sidebar = () => {
 const [selected, setSelected] = useState(0); // this is local state variable
  const dispatch = useDispatch();
  return (
    <div className='w-[15%]'>
      <div className='p-3'>
        <button onClick={()=>  dispatch(setOpen(true))} className='flex items-center gap-2 p-4 rounded-2xl hover:shadow-md bg-[#C2E7FF]' >
          <LuPencil size={'24px'} />
          Compose
        </button>
      </div>
      <div className='text-gray-500'>
        {
          SidebarItems.map((item, idx) => {
            return (
              <div onClick={() => setSelected(idx)} key={idx} className='flex items-center gap-2 bg-[#C2E7FF] p-4 rounded-2xl hover:shadow-md'>
              
                {item.icon}
                <p>{item.text}</p>
              </div>
            )
          })
        }


<div className='flex items-center pl-4 gap-4 cursor-pointer hover:bg-gray-200 rounded-r-full py-1'>
  <MdOutlineKeyboardArrowDown size={"20px"}/>
  <span>More</span>
</div>

      </div>
<div></div>
    </div>
  );
};

export default Sidebar;


