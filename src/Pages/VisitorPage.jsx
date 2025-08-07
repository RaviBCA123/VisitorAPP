import { useRef } from "react";
import { useEventContext } from "../Context/UseContext";

function VisitorPage() {
  const message = useRef();
  const { Eventname, Orgname, name, setname, arraylist, setarraylist } =
    useEventContext();

  const handleOnClick = () => {
    setname(message.current.value);
    const list = [...arraylist, message.current.value];
    setarraylist(list);
    message.current.value = "";
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Visitor Check-In</h3>

      <div className="mb-3">
        <label className="form-label">Enter Your Name:</label>
        <div className="input-group">
          <input type="text" ref={message} placeholder="Enter name" />
          <button className="btn btn-primary" onClick={handleOnClick}>
            Check in
          </button>
        </div>
      </div>

      <div className="alert alert-success">
        <strong>Welcome,</strong> {name}
      </div>

      <ul className="list-group mb-3">
        {arraylist.map((ele, index) => (
          <li key={index} className="list-group-item">
            {ele}
          </li>
        ))}
      </ul>

      <div className="border p-3 rounded bg-light">
        <p className="mb-1">
          <strong>• Event:</strong> <span>{Eventname}</span>
        </p>
        <p className="mb-0">
          <strong>Organizer:</strong> <span>{Orgname}</span>
        </p>
      </div>
    </div>
  );
}

export default VisitorPage;
