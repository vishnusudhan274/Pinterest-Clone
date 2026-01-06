import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function Home() {
  const [pins, setPins] = useState([]);

  useEffect(() => {
    API.get("/pins").then(res => setPins(res.data));
  }, []);

  return (
    <div className="grid">
      {pins.map(pin => (
        <img
          key={pin._id}
          src={`http://localhost:5000/uploads/${pin.image}`}
          alt=""
        />
      ))}
    </div>
  );
}
