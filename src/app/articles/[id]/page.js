'use client'
import { useParams } from "next/navigation";
import { Article, BottomLocation, BottomNavBar, Comments, Guncel, Navbar, NavbarDesktop, SendComment } from "../../layout";
import { ArticleAuthorStore, ArticleNameStore, ArticleReadStore, ArticleLikeStore, ArticleTimeStore } from "../../stores";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { backend_api } from "../../variables";
import jwt from 'jsonwebtoken';

function Blogarticles(){

  const [isliked,setLiked]=useState();
    const [url1,seturl1]=useState(null);
        const [name1,setName1]=useState(null);
  function liketap() {
    
    if (url1!=null && name1!=null) 
   axios.post(`${backend_api}little/`,{u:name1,t:url1,c:"like",d:1}).then((value)=>{
    if (value.data=="yes")
    setLiked(true);
    if (value.data=="no")
      setLiked(false);
   }).catch();
  
  }
      const [art,setArt]=useState(null);
      const endref=useRef();
      let flag=0;
  useEffect(()=>{
      const url=window.location.href;
    const newurl=decodeURIComponent(url.substring(url.indexOf("articles/")+9,url.length));
      seturl1(newurl);
        const user=jwt.decode(localStorage.getItem("token")).name;
        setName1(user);
setTimeout(()=>{
      axios.post(`${backend_api}little/`,{u:user,t:newurl,c:"read"}).then().catch();
    },60000);
  
  axios.post(`${backend_api}little/`,{u:user,t:newurl,c:"like",d:2}).then((value)=>{
  if (value.data=="yes")
  setLiked(true);
else
  setLiked(false);
  }).catch();

    axios.post(`${backend_api}articles/`,{u:newurl}).then((value)=>{
    
      setArt(value.data[0]);
      }).catch();
    });
    const params=useParams();
    const {id}=params;

    return ((art==null)?<div>Yukleniyor...</div>:<div className="overflow-x-hidden">
    <div className="flex flex-col justify-center items-center">
        <div className="block md:hidden"><Navbar /></div>
        <div className="hidden md:block"><NavbarDesktop /></div>
        <div className="flex flex-col md:flex-row m-[10px]">
    <div className="w-[95vw] md:w-[65vw] flex flex-wrap justify-evenly">      
    <Article adi={art.name}  icerik={art.fullarticle} read={art.read.length} like={art.like.length} time={art.time} />
    <div className="w-full flex justify-end">
 <div onClick={liketap} className={`h-[30px] w-[30px] m-[10px] ${isliked?`bg-red-600`:`bg-[#1C1C1C]`} hover:bg-red-300 text-white flex justify-center items-center rounded-[50%]`}><img src={`/images/like_white.svg`} alt="like" width={15} height={15} /></div>

    </div>
       <SendComment />
  <div className="mt-[20px]"><Comments /></div>
    </div>
    <p className="h-[20px]"></p>
    <div className="flex flex-col">
    <Guncel />
         
 
    </div>
    </div>
    <BottomNavBar />
    <BottomLocation />
      </div>

    </div>)
}

export default Blogarticles;