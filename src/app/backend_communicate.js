import axios from "axios";
import { backend_api } from "./variables";

export async function Senduser(){
axios.post(`${backend_api}/signup/`,{name:"Yhlas",mail:"Ononono"});
}