import {io} from "socket.io-client";
//connect react to backend
const socket=io(import.meta.env.VITE_SOCKET_URL,
    {
        withCredentials:true,
        autoConnect:false
    }
);
 //connect to backend
    socket.on("connect",()=>{
        console.log("connected to server:",socket.id);
    });
    //check connection error
    socket.on("connection_error",(error)=>{
        console.log("connection error:",error.message);
    });
export default socket;