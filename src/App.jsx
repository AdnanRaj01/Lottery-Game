// import Lottery from './Lottery';
import './App.css'
// import TicketNum from './TicketNum';
// import Ticket from './Ticket';
import Lottery from './Lottery';
import {sum} from './helper';



function App() {

  let winCondition = (ticket) => {
    return sum(ticket) === 15;
    // Conditions
    // return ticket.every((num) => num === ticket[0]);
    // ticket[0] === 0;
  }

  return (
    <>
     <Lottery num={3}  winCondition = {winCondition}/>
    </>
  );
}

export default App;
