import { useState } from "react";
import {FaUserPlus} from 'react-icons/fa'

const QueueForm = ({onAdd}) => {

  const [name, setName] = useState('');

  const [service, setService] = useState('')


  const handleSubmit = (event)=>{
    event.preventDefault();

    //Validation Part 

    if(!name.trim() || !service.trim()) return

    onAdd({name , service});
    setName('');
    setService('');

  }
  return (
    <div>
      <form className="queue-form" onSubmit={handleSubmit}>
        <h2>Add To Queue</h2>

        <div className="form-group">
          <input type="text" 
          placeholder="Customer Name"
          onChange={(e)=>setName(e.target.value)}
          value={name}
           />
        </div>

        <div className="form-group">
          <select value={service} onChange={(e)=>setService(e.target.value)}>

            <option value="">Select Service</option>
            <option value="cunsoltation">Cunsoltation</option>
            <option value="payment">Payment</option>
            <option value="support">Support</option>
            
          </select>
        </div>
        <button type="submit"><FaUserPlus/>Add Customer</button>
      </form>
    </div>
  )
}

export default QueueForm