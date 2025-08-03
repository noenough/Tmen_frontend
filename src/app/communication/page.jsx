import { BottomLocation, BottomNavBar, Navbar, NavbarDesktop, SendtoAdmin } from "../layout";

function Communication(){
    return (<div className="flex flex-col overflow-x-hidden ">
        
        <div className="w-screen h-screen flex flex-col justify-between items-center">
                    <div className="block md:hidden"><Navbar /></div>
                    <div className="hidden md:block"><NavbarDesktop /></div>
       <SendtoAdmin />
        <div>
     <BottomNavBar />
        </div>
   
        <BottomLocation />
        </div>
        
    </div>)
}

export default Communication;