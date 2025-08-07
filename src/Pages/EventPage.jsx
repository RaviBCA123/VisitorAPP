import { useRef } from "react";
import { useEventContext } from "../Context/UseContext";

function EventPage() {
  let Ename = useRef();
  let Oname = useRef();

  const { Eventname, setEventname, Orgname, setOrgname } = useEventContext();

  const handleOnClick = () => {
    setEventname(Ename.current.value);
    setOrgname(Oname.current.value);
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Enter Event Information</h3>

      <div className="mb-3">
        <label className="form-label">Event Name:</label>
        <input type="text" ref={Ename} className="form-control" placeholder="Enter event name" />
      </div>

      <div className="mb-3">
        <label className="form-label">Organizer Name:</label>
        <input type="text" ref={Oname} className="form-control" placeholder="Enter organizer name" />
      </div>

      <button className="btn btn-success mb-4" onClick={handleOnClick}>
        Save Event Info
      </button>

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

export default EventPage;
