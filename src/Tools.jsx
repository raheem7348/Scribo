import React from 'react'
import { FaPen } from 'react-icons/fa'
import { MdOutlineTextFields } from 'react-icons/md'
import { FaSlash } from 'react-icons/fa6'
import { RiRectangleLine } from 'react-icons/ri'
import { GrSelect } from 'react-icons/gr'
import { IoEllipseOutline } from 'react-icons/io5'
import { GiLaserBurst } from 'react-icons/gi'
import { LuEraser } from 'react-icons/lu'
import { HiCursorClick } from 'react-icons/hi'
const Tools = () => {

  const tools = [
    {
      name:"pen",
      icon: FaPen,
      type:1
    },
     {
      name:"Text",
      icon:MdOutlineTextFields,
      type:2
    },
     {
      name:"Line",
      icon: FaSlash,
      type:4
    }, {
      name:"Rectangle",
      icon: RiRectangleLine,
      type:8
    }, {
      name:"Ellipse",
      icon: IoEllipseOutline,
      type:16
    }, {
      name:"Select",
      icon: GrSelect,
      type:32
    }, {
      name:"Eraser",
      icon: LuEraser,
      type:64
    }, {
      name:"Laser",
      icon: GiLaserBurst,
      type:128
    },
     {
      name:"Click",
      icon: HiCursorClick,
      type:256
    }
  ]


  return (
    <div className='w-[80] h-[90vh] bg-white rounded-3xl shadow-xl absolute top-5 left-5 flex flex-col items-center py-6 gap-4 z-[100]'>
       {/* {
        tools.map((tool, index)=>(
          
        ))
       } */}
    </div>
  )
}

export default Tools
