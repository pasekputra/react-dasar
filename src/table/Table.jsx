import Row from "./Row";

export default function Table() {
  return (
    <table border="1">
      <tbody>
        {/* key bebas di isi */}
        <Row key="1" id="1" text="satu" />
        <Row key="2" id="2" text="dua" />
        <Row key="3" id="3" text="tiga" />
      </tbody>
    </table>
  );
}
