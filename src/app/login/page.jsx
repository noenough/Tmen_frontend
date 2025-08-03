'use client'
import { Giris, Tanitim } from "../layout";


function Login(){
    return (<div className="flex flex-col md:flex-row overflow-x-hidden">
        <Tanitim />
        <div className="md:w-[55vw]"></div>
        <Giris />
        </div>)
}

export default Login;