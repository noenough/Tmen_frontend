'use client'
import { Geist, Geist_Mono,Inter } from "next/font/google";
import "./globals.css";
import {Typewriter} from "react-simple-typewriter";
import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import axios from "axios";
import { backend_api } from "./variables";
import { useRouter } from "next/navigation";
import validator from "validator";
import jwt from 'jsonwebtoken';
import { ArticleAuthorStore, ArticleLikeStore, ArticleNameStore, ArticleReadStore, ArticleTimeStore } from "./stores";

const tanitimsozleri=["Testosteronunuz azmı?","Kendinizi kötümü hissediyorsunuz?"];
const errors=["E-postayı doğru şekilde yazınız.İçinde @ karateri olmalıdır", "Bu isim zaten kullanıldı",'"Şifre" ve "Şifre Yeniden" eşleşmiyor',"İsim en az 3 karakter içermelidir", "Şifre en az 6 karakter içermelidir","Kullanıcı adı ya da şifre yanlış"]
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const InterSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${InterSans.variable} antialiased bg-[#FDF6F0] font-extralight text-xl`}
      >
        {children}
      </body>
    </html>
  );
}

export function Tanitim(){
  return (
    <div className="w-screen h-[300px] md:fixed md:w-[55vw] md:h-screen bg-[#1C1C1C] flex flex-col justify-center items-center md:rounded-tr-[50px] rounded-bl-[50px] md:rounded-bl-none rounded-br-[50px] shadow-[0px_10px_10px_gray] md:shadow-[10px_5px_10px_gray]">
     <div className="w-[150px] h-[150px] md:w-[300px] md:h-[300px] rounded-[50%] bg-[url(../../public/TmenLogo.png)] bg-cover "> </div>
     <div className="h-[50px]"></div>
     <p className="text-white text-xl md:text-2xl">  <Typewriter words={tanitimsozleri} cursor loop delaySpeed={1000} deleteSpeed={50} /> </p>
 
    </div>
    
  )
}

export function Giris(){
    const [error,Seterror] = useState(null);
  const username=useRef();
  const password=useRef();
  const router=useRouter();
  function tap(){
  if (username.current.value.length<3)
    Seterror(errors[3]);
  else if (password.current.value.length<6)
    Seterror(errors[4]);
  else
  {
    axios.post(`${backend_api}login/`,{n:username.current.value,p:password.current.value},{headers:{'Content-Type': 'application/json'}}).then((value)=>{
    if (value.data=="no")
    Seterror(errors[5]);
    else
    {
    localStorage.setItem("token",value.data);
    router.push("/");
    }
    
    }).catch((error)=>
    Seterror(error));
  }
  }

  
  return (
   <div className="flex flex-col justify-center items-center flex-1 m-10">
    <p className="text-[40px] md:text-[50px] ">Giriş</p>
    <div className="h-[25px]"></div>
    <p className="text-[16px] text-red-600">{error}</p>
    <div className="h-[55px]"></div>
    <InputtextforLgn myref={username} inputtype={"text"} inputname={"Kullanıcı adı"} />
    <div className="h-[40px]"></div>
    <InputtextforLgn myref={password} inputtype={"password"} inputname={"Şifre"} />
    <div className="h-[50px]"></div>
    <ButtonforLgn name={"Giriş"} click={tap} />
    <div className="h-[30px]"></div>
      <a href="/signup"> <p className="text-[20px] md:text-[25px] text-[#5D7FD3] cursor-pointer">Kayıt ol</p></a> 
   </div>
    
  )
}

export function Kayit(){
  const [error,Seterror] = useState(null);
  const router=useRouter();
  const username=useRef();
  const mail=useRef();
  const password=useRef();
  const passwordAgain=useRef();
  function tap(){
    if (username.current.value.length<3)
    Seterror(errors[3]);
    if (!validator.isEmail(mail.current.value))
      Seterror(errors[0]);
    else if (password.current.value!=passwordAgain.current.value)
    Seterror(errors[2]);
    else if (password.current.value.length<6)
    Seterror(errors[4]);
    else
    {
    axios.post(`${backend_api}signup/`,{n:username.current.value,m:mail.current.value,p:password.current.value},{headers:{'Content-Type': 'application/json'}}).then((value)=>{
    if (value.data=="already")
    Seterror(errors[1]);
    else
    router.push("/verify");
    }).catch((error)=>
    Seterror(error));

    }
    }
  return (
   <div className="flex flex-col justify-center items-center flex-1 m-10">
    <p className="text-[40px] md:text-[50px]">Kayıt ol</p>
    <div className="h-[15px]"></div>
    <p className="text-[16px] text-red-600">{error}</p>
    <div className="h-[45px]"></div>
    <InputtextforLgn myref={username} inputtype={"text"} inputname={"Kullanıcı adı"} />
    <div className="h-[20px]"></div>
    <InputtextforLgn myref={mail} inputtype={"email"} inputname={"E-posta"} />
    
    <div className="h-[20px]"></div>
    <InputtextforLgn myref={password} inputtype={"password"} inputname={"Şifre"} />
    <div className="h-[20px]"></div>
    <InputtextforLgn myref={passwordAgain} inputtype={"password"} inputname={"Şifre yeniden"} />
    <div className="h-[50px]"></div>
    <ButtonforLgn click={tap} name={"Kayıt ol"} />
    <div className="h-[30px]"></div>
      <a href="/login"><p className="text-[20px] md:text-[25px] text-[#5D7FD3] cursor-pointer">Giriş</p></a>
   </div>   
  )
}

export function InputtextforLgn({inputtype,inputname,myref}){

  return (<div>
    <p className="text-gray-500 text-[16px]">{inputname}</p>
    <input ref={myref} type={inputtype} className="w-[80vw] h-[45px] p-2 md:w-[30vw] outline-0 border-1 bg-white rounded-2xl text-[16px]" />
    </div>
    
  )
}
export function ButtonforLgn({name,click}){

  return (<button onClick={click} className="w-[80vw] h-[45px] md:w-[30vw] bg-[#1C1C1C] rounded-3xl text-white hover:bg-[#575757]">{name}
    </button>
    
  )
}

export function IlkGirisTanitimi(){

  return (<div className="w-screen h-[80vh] flex flex-col justify-between items-center bg-gradient-to-r from-[#3C3B3F] to-[#605C3C] rounded-bl-[50px] rounded-br-[50px] shadow-[0px_15px_20px_gray]">
      <div>
    <div className="h-[10px]" />
      
       <p className="text-white font-bold text-3xl text-center">T MEN</p>
       <p className="text-white font-extralight text-xl italic text-center">"Bilimsel metotlarla Testoyu arttır"</p>
      
      </div>
    <div>
  <div className="h-[10vh]"></div>
       <div className="size-[200px] rounded-[50%] bg-[url(../../public/TmenLogo.png)] bg-cover shadow-[20px_25px_100px_black]"> </div>
       <p className="h-[10px]"></p>
    </div>
    
         <p className="text-white text-center text-2xl md:text-3xl">  <Typewriter words={tanitimsozleri} cursor loop delaySpeed={1000} deleteSpeed={50} /> </p>
         <div className="h-[100px]"></div>
         <p className="absolute top-[80vh] -translate-y-[60px] z-10 text-white text-xl">Bugün ücretsiz olarak</p>
         <Aramizakatilbuton />
  </div>
    
  )
}

export function IlkGirisTanitimiDesktop(){

  return (<div className="w-screen h-[80vh] flex flex-row justify-evenly items-center bg-gradient-to-r from-[#3C3B3F] to-[#605C3C] rounded-bl-[50px] rounded-br-[50px] shadow-[0px_15px_20px_gray]">
      <div className="flex flex-col w-[40vw]">
      
       <p className="text-white font-extralight text-5xl text-center">T MEN</p>
       <p className="h-[30px]"></p>
       <p className="text-white font-extralight text-xl italic text-center">"Bilimsel metotlarla Testoyu arttır"</p>
          <p className="h-[30px]"></p>
       <p className="text-white text-center text-2xl">  <Typewriter words={tanitimsozleri} cursor loop delaySpeed={1000} deleteSpeed={50} /> </p>
          <p className="h-[30px]"></p>
      <div className="flex flex-col justify-center items-center">
    <p className=" text-white text-xl text-center">Bugün ücretsiz olarak</p>
         <p className="h-[30px]"></p>
        <Aramizakatilbuton />
      </div>
     
        
      </div>
    <div>
       <div className="w-[300px] h-[300px] rounded-[30%] bg-[url(../../public/TmenLogo.png)] bg-cover shadow-[20px_25px_100px_black]"> </div>
    </div>
    
      
  </div>
    
  )
}


export function Aramizakatilbuton(){
  return(
  
<Link className="absolute md:static md:w-[300px] top-[80vh] flex justify-center items-center -translate-y-[50%] w-[60vw] h-[50px]  bg-gradient-to-r from-[#1A2A6C] via-[#B21F1F] to-[#FDBB2D] rounded-3xl hover:rounded-2xl" href={"/signup"}><div className="">
    <p className="text-white text-xl font-bold">Aramıza Katıl</p>

  </div></Link>)
}



export function BottomNavBar(){
  return(<div className="w-screen bg-[#1C1C1C] shadow-[0_-10px_20px_gray] rounded-tl-[50px] rounded-tr-[50px] flex flex-col justify-end">
  <div className="flex flex-wrap justify-evenly"><MailLink/> <TelegramLink/> <InstagramLink />
  </div>

     <div className="w-screen flex flex-wrap justify-evenly sm:justify-between items-center px-[20px]">
  <p className="visible md:hidden text-white text-[16px] text-center">© Tmen 2025 - Bütün hakları saklıdır</p>
    <p className="hidden md:block md:text-white md:text-[16px] md:text-center">© Tmen - Bütün hakları saklıdır</p>
    <p className="hidden md:block md:text-white md:text-[16px] md:text-center">2025</p>
  <p className="text-white text-[16px] text-center">Yhlas Annamuhammedov</p>
  </div>
  <div className="h-[80px] md:hidden"></div>
  </div>
    )
}

export function MailLink(){
  return(<a href="mailto:testosteronmenn@gmail.com"><div className="flex flex-row p-[20px] items-center">
  
     <div className={`w-[40px] h-[40px] bg-[url(../../public/socialMedia/mail.svg)] bg-cover bg-center`} />
     <p className="hidden md:block font-extralight pl-[10px] bg-gradient-to-r from-[#DBA723] to-white bg-clip-text text-clip text-transparent">mail</p>
  </div></a>)
}

export function TelegramLink(){
  return(<a href="https://t.me/tmengroup"><div className="flex flex-row p-[20px] items-center">
  
     <div className={`w-[40px] h-[40px] bg-[url(../../public/socialMedia/Telegram.svg)] bg-cover bg-center`} />
     <p className="hidden md:block font-extralight pl-[10px] bg-gradient-to-r from-[#419FD9] to-white bg-clip-text text-clip text-transparent">Telegram</p>
  </div></a>)
}
export function InstagramLink(){
  return(<div className="flex flex-row p-[20px] items-center">
  
     <div className={`w-[40px] h-[40px] bg-[url(../../public/socialMedia/instagram.svg)] bg-cover bg-center`} />
     <p className="hidden md:block font-extralight pl-[10px] bg-gradient-to-r via-[#8C3AAA] from-[#FA8F21]  to-[#D82D7E] bg-clip-text text-clip text-transparent">Instagram</p>
  </div>)
}

export function TanitimPage(){
  return(<div className="flex flex-col items-center overflow-x-hidden">
       <div className="block md:hidden"><IlkGirisTanitimi /></div>
    <div className="hidden md:block"><IlkGirisTanitimiDesktop /></div>
    <div className="h-[100px]"></div>
    <div className="size-[100px] bg-[url(../../public/yalogo_new.png)] bg-center bg-cover rounded-[50%]"></div>
    <p className="text-center">Yhlas Annamuhammedov tarafından geliştirilmiştir</p>
    <div className="h-[50px]"></div>
    <BottomNavBar />
  </div>)
}
export function EvDesktop(){
  return(<div className="h-screen flex flex-col items-center overflow-x-hidden">
   <NavbarDesktop />
   
   <div className="flex flex-row m-[20px]">
 <div className="flex flex-col">
<BizKimiz />
<p className="h-[10px]"></p>
<Encokokunan />
<p className="h-[10px]"></p>
<AnalyseDesktop />
 </div>
<Guncel />
   </div>
<BottomNavBar />
   </div>)
}

export function NavbarDesktop(){

  return(<div className="w-screen h-[60px] p-[20px] flex flex-row bg-[#1C1C1C] items-center justify-between px-[10px] rounded-bl-3xl rounded-br-3xl shadow-[0_10px_20px_gray]">
  <div>
  <div className="size-[45px] bg-[url(../../public/TmenLogo.png)] bg-center bg-cover rounded-[50%] mr-[50px]"></div>
  </div>

  <SearchbarDesktop />
  <div className="w-full flex flex-row justify-evenly text-white text-[15px] font-normal">
  <Link href="/"><p>Ana sayfa</p></Link>
  <Link href="/articles"><p>Makaleler</p></Link>
  <Link href="/communication"><p>İletişim</p></Link>
  </div>
<div>
 <div className="size-[50px] bg-[url(../../public/profile.png)] bg-center bg-cover rounded-[50%]"></div>

</div>
     </div>)

}


export function Ev(){
  const [ana,setAna]=useState([]);
  useEffect(()=>{
 axios.post(`${backend_api}little/`,{c:"analyse"}).then((value)=>{
 setAna(value.data);
 }).catch();
  },[])
  return(<div className="flex flex-col items-center overflow-x-hidden">
  <Navbar />
  <div className="h-[20px]"></div>
  <Searchbar />
    <div className="h-[20px]"></div>
  <BizKimiz />
      <div className="h-[20px]"></div>
  <Encokokunan />
  <div className="h-[20px]"></div>
  <Guncel />
  <div className="h-[20px]"></div>
  <Analyse bgclr={"red"} name={ana[0]} type={"Kullanıcı"}/>
    <div className="h-[20px]"></div>
  <Analyse bgclr={"orange"} name={ana[1]} type={"Makale"}/>
    <div className="h-[20px]"></div>
  <Analyse bgclr={"green"} name={ana[2]} type={"Yorum"}/>
    <div className="h-[100px]"></div>
    <BottomNavBar />
    <BottomLocation />
</div>)
}

export function Navbar(){
  return(<div className="w-screen h-[60px] flex flex-row bg-[#1C1C1C] items-center justify-between px-[10px] rounded-bl-3xl rounded-br-3xl shadow-[0_10px_20px_gray]">
  <div className="size-[40px] bg-[url(../../public/TmenLogo.png)] bg-center bg-cover rounded-[50%]"></div>
  <p className="text-white font-serif">T men</p>
  <div className="size-[40px] bg-[url(../../public/profile.png)] bg-center bg-cover rounded-[50%]"></div>
  </div>)
}

export function SearchbarDesktop(){
  return(<div className="w-full max-w-[500px] h-[40px] px-[10px] flex flex-row items-center border-[1px] border-white bg-[#4D4D4D] rounded-3xl p-2 text-white">
  <div className="size-[20px] bg-[url(../../public/search.png)] bg-no-repeat bg bg-center bg-cover" />
  <p className="w-[10px]"></p>
  <input type="text" className="w-[80 vw] outline-none border-none focus:outline:none text-xl" placeholder="Ara" />

  </div>)
}

export function Searchbar(){
  return(<div className="w-[95vw] h-[40px] flex flex-row items-center border-[1px] border-[#717171] rounded-3xl p-2">
  <div className="size-[20px] bg-[url(../../public/search_white.svg)] bg-no-repeat bg bg-center bg-cover" />
  <div className="w-[1px] h-[40px] bg-[#979797] mx-[10px] " />
  <input type="text" className="w-[80 vw] outline-none border-none focus:outline:none text-xl" placeholder="Ara" />

  </div>)
}

export function BizKimiz(){
  return(<div className="w-[95vw] md:w-[65vw] flex flex-col bg-white items-start border-[1px] border-black rounded-3xl p-2 text-[18px] italic text-start">
  <p><span className="font-bold">T men’e</span> Hoş geldiniz</p>
  <br />
  <p>Burası <span className="font-bold">bilimsel makaleler</span> ile desteklenen <span className="font-bold">Testosteron ve Erkek mentalitesi </span>

hakkında bilgi alabileceğiniz <span className="font-bold">ücretsiz</span> bir topluluktur!</p>
  <br />
<p>Okumaya <span className="font-bold text-blue-500">makaleler</span> bölümünden başlayabilirsiniz!</p>
  </div>)
}

export function Encokokunan(){
    const [artcle,setArtcle]=useState([]);

  useEffect(()=>{
    axios.post(`${backend_api}articles/`).then((value)=>{
      value.data.sort((a, b) => b.read - a.read)
      setArtcle(value.data);
      
      }).catch();

  },[]);  
  return(<div className="w-[95vw] md:w-[65vw] min-h-[60vh] bg-white border-[1px] flex flex-col items-center border-black rounded-b-3xl">
  <Baslik name={"En çok okunan makaleler"}/>

<div className="w-full flex flex-col items-center p-[5px]">
   {
  artcle.map((value,index) => {return(
  <Makalelerencokokunan key={index} name={value.name} author={value.author} n_read={value.read.length} n_like={value.like.length} n_time={value.time} n_date={value.date} />
  )

  })
   }
  </div>

  
  </div>)
}
export function Makalelerencokokunan({name,author,n_read,n_like,n_time,n_date}){
  
 
  return (<div className="w-[97%] rounded-xl mt-[10px]  border-[1px] border-black bg-gradient-to-r from-[#1C1C1C]  to-[#FFFFFF] text-[15px] flex flex-row justify-between items-center">
  <div className="my-[10px] w-fit h-full rounded-xl flex justify-center items-center pl-[10px] text-[#E0E0E0]">{name}</div>
  <div className="text-black flex flex-row items-center">
    <p className="text-[12px]">{n_date}</p><div className="w-[10px]" />
  <ReadandLike read={n_read} like={n_like} time={n_time}/>
      <div className="w-[10px]"></div>
  <a href={`/articles/${encodeURIComponent(name)}`} className="font-bold text-blue-500 text-[14px]">Daha fazla</a>
        <div className="w-[5px]"></div>
  </div>



  </div>
  )

}


export function Baslik({name,isarticle,read,like,time}){
  return(<div className="w-full h-[40px] bg-[#1C1C1C] rounded-b-2xl px-2 flex items-center shadow-[0_10px_20px_gray] justify-between">
    <p className="text-white text-[18px]">{name}</p>
    {isarticle?<ReadandLikewhite read={read} like={like} time={time} />:<div/>}
  </div>)
}



export function SendtoAdmin({user,comment,date}){
return(  <div className="mt-[20px] flex flex-col justify-center items-center">
       <p className="font-bold text-[18px]">Admin'e Gönder</p>
       <div className="w-[95vw] md:w-[65vw] rounded-t-xl rounded-b-xl  h-[200px] text-[20px] flex flex-col justify-between bg-white border-[1px] border-black">
<div className="m-[5px] flex-1">
 <textarea className="w-full h-full outline-none text-[18px] resize-none"  placeholder="Yaz..."/>
</div>
  <div className="w-full h-[40px] bg-[#1C1C1C] rounded-xl flex justify-center items-center"><p className="text-white">Gönder</p></div> 
  </div>
    </div>
  )
}

export function Comment({user,comment,date}){
return(<div className="flex flex-col justify-center text-[13px] mx-[10px] overflow-clip wrap-break-word">
  <div className="flex flex-row items-center">
    <div className="overflow-x-auto"><p className="underline text-[14px] font-bold">@{user}</p></div><div className="w-[12px]" /> <div><p className="text-[12px] font-bold">{date}</p></div> </div>
      <div className="wrap-break-word">{comment}</div>
      <div className="h-[10px]"></div>
      <div className="bg-[#1C1C1C] h-[1px] w-[20px] flex justify-center items-center"></div>
</div>)
}

export function SendComment(){
      const url=window.location.href;
    const newurl=decodeURIComponent(url.substring(url.indexOf("articles/")+9,url.length));
         const adi=jwt.decode(localStorage.getItem("token")).name;
  const tref=useRef();
 function tap() {

     
     if (validator.isEmpty(tref.current.value))
    alert("Yorum boşluğunu doldurun"); 
  else
      axios.post(`${backend_api}comments/`,{user:adi,text:tref.current.value,theme:newurl}).then(()=>{
      }).catch();
 }
  return(
    <div className="mt-[20px]">
       <p className="font-bold text-[18px]">Yorum Gönder</p>
       <div className="w-[95vw] md:w-[65vw] rounded-t-xl rounded-b-xl  h-[200px] text-[20px] flex flex-col justify-between bg-white border-[1px] border-black">
<div className="m-[5px] flex-1">
 <textarea ref={tref} className="w-full h-full outline-none text-[18px] resize-none"  placeholder="Yorum yaz..."/>
</div>
  <div onClick={tap} className="w-full h-[40px] bg-[#1C1C1C] hover:bg-[#575757] rounded-xl flex justify-center items-center"><p className="text-white">Gönder</p></div> 
  </div>
    </div>
  )
}
export function Comments(){
      const url=window.location.href;
    const newurl=decodeURIComponent(url.substring(url.indexOf("articles/")+9,url.length));
  const [commentarray,setCommentarray]=useState([]);
  useEffect(()=>{
    axios.post(`${backend_api}comments/`).then((value)=>{
      value.data.reverse();
      setCommentarray(value.data); 
      }).catch();
    });
return(<div className="w-[95vw] md:w-[65vw] md:h-[60vh] h-[50vh] text-[20px] bg-white border-[1px] border-black rounded-b-3xl overflow-y-auto">
  <Baslik name={"Yorumlar"}/>

  {
  commentarray.map((value,index)=>{return(
  (value.theme==newurl)?
  <div  key={index} className="my-[10px]"><Comment user={value.user} comment={value.text} date={value.time} /></div>:<div key={index} />
  )
  })
  }
   
  </div>)
}

export function Guncel(){
    const [commentarray,setCommentarray]=useState([]);
  useEffect(()=>{
    axios.post(`${backend_api}comments/`).then((value)=>{
      value.data.reverse();
      setCommentarray(value.data); 
      }).catch();
    });
  return(<div className="w-[95vw] overflow-y-auto md:w-[30vw] md:h-screen md:ml-[20px] h-[90vh] text-[20px] bg-white border-[1px] border-black rounded-b-3xl">
  <Baslik name={"Güncel"}/>
   {
  commentarray.map((value,index)=>{return(
  <div key={index} className="my-[10px]">
    
  <div className="text-[13px] font-extrabold mx-[10px]"><p key={index}><span className="font-extralight">Makale:</span> {value.theme}</p></div>
  <Comment user={value.user} comment={value.text} date={value.time} />
  </div>

  )
  })
  }
  </div>)
}
//Analyse
export function Analyse({bgclr,name,type}){
  const bgcolor={
    red:"bg-[red]",
    orange:"bg-[orange]",
    green:"bg-[green]",
  }[bgclr];
  return(<div className={`w-[95vw] h-[100px] ${bgcolor} flex flex-col justify-center items-center text-white rounded-3xl border-[1px] border-black`}>
  <p className="text-4xl">{name}</p>
  <p>{type}</p>
  </div>)
}

export function AnalyseDesktop(){
 const [ana,setAna]=useState([]);
  useEffect(()=>{
 axios.post(`${backend_api}little/`,{c:"analyse"}).then((value)=>{
 setAna(value.data);
 }).catch();},
[])
  return(<div className={`w-[65vw] h-[150px] bg-gradient-to-r from-[red] via-[orange] to-[green] flex flex-row justify-evenly items-center text-white rounded-3xl border-[1px] border-black`}>
  <div className="flex flex-col items-center">
  <p className="text-5xl">{ana[0]}</p>
  <p>Kullanıcı</p>
  </div>
  <div className="w-[1px] h-full bg-white "/>
  <div className="flex flex-col items-center">
  <p className="text-5xl">{ana[1]}</p>
  <p>Makale</p>
  </div>
  <div className="w-[1px] h-full bg-white "/>
  <div className="flex flex-col items-center">
  <p className="text-5xl">{ana[2]}</p>
  <p>Yorum</p>
  </div>
  
  </div>)
}

export function BottomLocation(){
  return(<div className="md:hidden w-screen h-[70px] fixed bg-[#1C1C1C] bottom-0 rounded-t-3xl shadow-[0_-10px_40px_black] flex flex-row justify-around">
  <Link href={"/"}><BottomLocationWidgets url={"a"} name={"Ana sayfa"}/></Link> 
  <Link href={"/articles"}><BottomLocationWidgets url={"m"} name={"Makaleler"}/></Link>
  <Link href={"/communication"}><BottomLocationWidgets url={"t"} name={"İletişim"}/> </Link>

  </div>)

}

export function BottomLocationWidgets({url,name}){
  const photo={
  a:"bg-[url(/home.png)]",
  m:"bg-[url(/makaleler.png)]",
  t:"bg-[url(/iletisim.png)]"
  }[url];
  return(<div className="flex flex-col text-[17px] justify-center items-center text-white">
  <div className={`w-[30px] h-[40px] ${photo} bg-contain bg-center bg-no-repeat z-10`} />
  <p className="text-white text-sm">{name}</p>
  </div>)
}

export function ArticlePage(){
    const [artcle,setArtcle]=useState([]);

  useEffect(()=>{
    axios.post(`${backend_api}articles/`).then((value)=>{
      value.data.reverse();
      setArtcle(value.data);
      
      }).catch();

  },[]);  
  return(<div className="flex flex-col justify-center items-center">
    <div className="block md:hidden"><Navbar /></div>
    <div className="hidden md:block"><NavbarDesktop /></div>
  
<div className="flex flex-col md:flex-row m-[20px]">
<div className="w-[95vw] md:w-[65vw] flex flex-wrap justify-evenly">
 {
  artcle.map((value,index) => {return(
  <a key={index} href={`/articles/${encodeURIComponent(value.name)}`}><ArticleItems photourl={value.photourl} name={value.name} author={value.author} n_read={value.read.length} n_like={value.like.length} n_date={value.date} n_time={value.time} /></a>
  )

  })
}




</div>
<p className="h-[20px]"></p>
<div className="flex flex-col">
<Guncel />

</div>

</div>
<BottomNavBar />
<BottomLocation />
  </div>)
}

export function ArticleItems({photourl,name,author,n_time,n_read,n_like,n_date}){
  return(<div className="w-[95vw] md:w-[43vw] max-w-[245px] m-[15px] h-[300px] flex flex-col justify-between items-end bg-white rounded-3xl border-[1px] border-black">
  <div className="w-full">
 <div className="w-full h-[170px] bg-cover bg-center bg-no-repeat border-[1px] border-black rounded-3xl"><img src={photourl} alt={name} className=" object-cover w-full h-full rounded-3xl" /></div>
  <div className="m-[5px] mr-[10px]">
    <div> <p className="w-full md:w-[40vw] max-w-[240px] h-[50px] overflow-clip text-ellipsis text-[15px] font-bold">{name}</p></div>
  </div>
  </div>
 
     <div className="w-full flex flex-col my-[5px] mx-[10px] items-end text-[16px]"><p className="">Yazar:{author}</p><p className="text-[14px]">{n_date}</p><ReadandLike read={n_read} like={n_like} time={n_time} /></div>
  </div>)
}

export function ReadandLike({read,like,time}){
  return(<div className="flex flex-row text-[13px]">
<img src={`/images/time.svg`} alt="time" width={12} height={12} /><div className="w-[5px]"/><p >{(time!=null)?time:0}</p>
      <div className="w-[10px]"></div>
    <img src={`/images/eye.svg`} alt="read" width={12} height={12} /><div className="w-[5px]"/><p>{(read!=null)?read:0}</p>
    <div className="w-[10px]"></div>
<img src={`/images/like.svg`} alt="like" width={12} height={12} /><div className="w-[5px]"/><p >{(like!=null)?like:0}</p>

</div>)

}


export function Article({adi,icerik,read,like,time}) {
  return(<div className="w-[95vw] md:w-[65vw] bg-white border-[1px] flex flex-col items-center border-black rounded-b-3xl">
  <Baslik name={adi} isarticle={true} read={read} like={like} time={time}/>
   
  <div dangerouslySetInnerHTML={{ __html: icerik}} className="text-[18px] p-[3px] text-justify"></div>
  </div>)

}

export function ReadandLikewhite({read,like,time}){
  return(<div className="flex flex-row text-[15px] text-white">
<img src={`/images/time_white.svg`} alt="time" width={12} height={12} /><div className="w-[5px]"/><p>{(time!=null)?time:0}</p>
      <div className="w-[10px]"></div>
    <img src={`/images/eye_white.svg`} alt="read" width={12} height={12} /><div className="w-[5px]"/><p>{(read!=null)?read:0}</p>
    <div className="w-[10px]"></div>
<img src={`/images/like_white.svg`} alt="like" width={12} height={12} /><div className="w-[5px]"/><p >{(like!=null)?like:0}</p>

</div>)

}