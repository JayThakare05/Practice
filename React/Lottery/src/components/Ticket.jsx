
import './ticket.css'
import TicketNum from "./TicketNum"
export default function Ticket({tickets}){
    return (
        <><div className="ticket">
            {tickets.map((tic,idx)=>{
               return <TicketNum num={tic} key={idx}/>
            })}
            </div>
        </>
    )
}