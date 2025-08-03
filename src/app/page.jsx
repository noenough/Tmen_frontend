'use client'
import { useEffect, useState } from "react";
import { BottomNavBar, Ev, EvDesktop, IlkGirisTanitimi, IlkGirisTanitimiDesktop, TanitimPage } from "./layout";

import { backend_api } from "./variables";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
  const [tokenvarmi,setTokenvarmi]=useState(null);
  const router=useRouter();
  useEffect(()=>{

    const token = localStorage.getItem("token");
    if (token!=null)
    {
    axios.post(`${backend_api}verifytoken/`,{},{headers:{Authorization:`Bearer ${token}`}},).then((value)=>{
      if (value.data !== "norm")
      router.push("/login");
    
    }); 
    setTokenvarmi(!!token);
    }
    else
      setTokenvarmi(false);
  },[])
  return (
  (tokenvarmi==null)?<div>Yukleniyor...</div>:
  <div>
 {tokenvarmi?<div>
    <div className="block md:hidden"><Ev/></div>
  <div className="hidden md:block"><EvDesktop/></div>
  </div>:<TanitimPage />
 } 

  </div>
  );
}
