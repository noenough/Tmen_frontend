'use client'
import axios from "axios";
import { useEffect } from "react";
import { backend_api } from "../../variables";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";


function VerifyPagewithToken(){
    const params=useParams();
    const router=useRouter();
    const {id}=params;
    useEffect(()=>{

    axios.post(`${backend_api}verifymail/`,{id},{headers:{'Content-Type':'application/json'}}).then((value)=>{
        if (value.data=="no")
        router.push("/");
    else
    {
        localStorage.setItem("token",value.data);
        router.push("/");
    }
        }).catch()
    },[])
    return (<div className="flex flex-col md:flex-row overflow-x-hidden">
         <p className="text-green-500">Başarıyla Kayıt oldunuz!</p> 
         </div>)
}

export default VerifyPagewithToken;