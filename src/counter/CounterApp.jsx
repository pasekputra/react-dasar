import { useState } from "react";
import Counter from "./Counter";

export default function CounterApp() {
  const [show2, setShow2] = useState(true);

  function handleChange(e) {
    setShow2(e.target.checked);
  }

  return (
    <div>
      {/* jika benar akana menampoilkan pasek*/}
      {/* {show2 ? <Counter name="pasek" /> : <p>Hilang</p>} */}
      {/* jika benar maka counter name pasek akam di tampilkan */}
      {/*  */}
      {/* {show2 ? (
        <div>
          <Counter name="pasek" />
        </div>
      ) : (
        <section>
          <Counter name="panji" />
        </section>
      )} */}
      {/* logica end */}
      {!show2 && <Counter name="budi " />}
      {show2 && <Counter name="andra " />}
      <input type="checkbox" checked={show2} onChange={handleChange} />
      tampilkan Counter 2
    </div>
  );
}
