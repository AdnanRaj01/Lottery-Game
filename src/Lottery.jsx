import { useState } from "react";
import { genTicket} from "./helper";
import "./Lottery.css";
import Ticket from "./Ticket";

export default function Lottery({n = 3, winCondition}) {
    let [ticket, setTicket] = useState(genTicket(n));

   let isWinning = winCondition(ticket);

   let buyTicket = () => {
    setTicket(genTicket(n))
   }

    return(
        <div>
            <h2>Lottery Game!</h2>
            <Ticket ticket={ticket}/>
            <button onClick={buyTicket}>Buy New Ticket</button>
            <br></br>
            {isWinning && <h2>Congratulations, you win!</h2>}
        </div>
    );
}