import Ticket from "./Ticket"
import { Num,isWinning } from "../helper"
import { useState } from "react";
export default function Lottery({n,winningCond}){
    let[ticket,setTicket]=useState([]);
   
    return(
        <>
            <h1>Lottery</h1>
           <Ticket tickets={ticket} />
            <button onClick={()=>{setTicket(Num(n))}}>Buy Ticket</button>
        
            {ticket.length > 0 && (
            <h2 style={{ color: winningCond(ticket, 15) ? "green" : "red" }}>
                {winningCond(ticket, 15) ? "You Won" : "You Lose"}
            </h2>
            )}


        </>
    )
}