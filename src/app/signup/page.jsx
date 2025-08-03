'use client'
import {ErrorMessage, Kayit, Tanitim } from "../layout";

function Signup(){
    return (<div className="flex flex-col md:flex-row overflow-x-hidden">
      
        <Tanitim />
        <div className="md:w-[55vw]"></div>
        <Kayit />
        </div>)
}

export default Signup;