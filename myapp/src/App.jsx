import React, { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "BOOK_EVENT":
      return [...state, action.payload];
    default:
      return state;
  }
};

export default function App() {
  const [bookings, dispatch] = useReducer(reducer, []);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleBookEvent = () => {
    if (name && phone) {
      const bookingId = bookings.length + 1;
      dispatch({ type: "BOOK_EVENT", payload: { bookingId, name, phone } });
      setName("");
      setPhone("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Event</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={handleBookEvent}>Book Event</button>

      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.bookingId}>
              <td>{b.bookingId}</td>
              <td>{b.name}</td>
              <td>{b.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
