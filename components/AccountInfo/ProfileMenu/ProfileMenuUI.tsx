import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import {User} from '../../../store/authSlice';

interface ProfileMenuProps {
    src:string;
    user:User|null;
    open:boolean;
    menuData:{ id: number; text: string; icon: React.ElementType; event: () => void }[];
    setOpen:(open:boolean)=>void;
}

export default function ProfileMenu({
    src,
    user,
    open,
    menuData,
    setOpen,
}:ProfileMenuProps){
    return (
        (<>
            <Menu as="div" className="relative inline-block text-left ">

                <MenuButton 
                    onClick={() => setOpen(!open)}
                    className="inline-flex items-center justify-center w-full rounded-full p-2 bg-bg-card hover:bg-bg-hover focus:outline-none"
                >
                    <img
                        src={src}
                        alt="Avatar"
                        className="w-10 h-10 rounded-full mr-5"
                    />
                    <span className="font-medium text-text">{user?.userName}</span>
                    <ChevronDownIcon
                        className={`w-5 h-5 text-text transition-transform duration-100`}
                        style={{
                            transform: open ? "rotateX(180deg)" : "rotateX(0deg)",
                            transformStyle: "preserve-3d"
                        }}
                    />
                </MenuButton>


                <MenuItems className="absolute right-0 z-10 mt-1 w-48 origin-top-right rounded-xl bg-bg-card shadow-lg ring-1 ring-white ring-opacity-5 focus:outline-none">
                    <div className="p-2">
                        {menuData.map((item)=>{
                            return (
                                <MenuItem key={item.id}>
                                    <div onClick={item.event} className="flex flex-row items-center hover:bg-bg-hover pl-2 pr-2 rounded-lg">
                                        <item.icon className="w-5 text-text h-5"/>
                                        <a className="block w-full px-2 py-2 text-left text-sm text-text">
                                        {item.text}
                                        </a>
                                    </div>
                                </MenuItem>
                            )
                        })}
                    </div>
                </MenuItems>
        
            </Menu>
        </>)
    )
}