import { useCallback, useReducer } from "react";

const reducer = (s, a) => ({ ...s, [a.f]: a.v });

const Child = ({ book }) => (
  <button className="pinkBtn" onClick={book}>Book Event</button>
);

export default function App() {
  const [state, dispatch] = useReducer(reducer, { id: "", name: "", phone: "" });

  const bookEvent = useCallback(() => {
    console.log("Booking:", state);
  }, [state]);

  const change = useCallback((e) => {
    dispatch({ f: e.target.name, v: e.target.value });
  }, []);

  return (
    <div>
      <h2>Event Booking</h2>

      <input name="id" placeholder="ID" onChange={change} />
      <input name="name" placeholder="Name" onChange={change} />
      <input name="phone" placeholder="Phone" onChange={change} />

      <Child book={bookEvent} />
    </div>
  );
}
