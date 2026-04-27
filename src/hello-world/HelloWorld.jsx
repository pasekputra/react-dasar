// import css
import "./HelloWorld.css";

// export default  -> llangsung menamoilkan
// xml

export default function HelloWolrd() {
  // menggunakan spred  syntax
  const props = {
    text: "hello world",
  };
  return (
    <div>
      {/* memamnggil function  */}
      <HeaderHelloWorld {...props} />
      <ParagraphHelloWorld />
    </div>
  );
}

// function HeaderHelloWorld() {
//   const text = "Hello World";

//   return (
//     <h1
//       style={{
//         color: "blue",
//         fontSize: "24px",
//         backgroundColor: "lightgray",
//         padding: "20px",
//         width: "100px",
//       }}
//     >
//       {text.toUpperCase()}
//     </h1>
//   );
// }

// spread syntax {}
function HeaderHelloWorld({ text = "ups lupa kasi text" }) {
  return <h1 className="title">{text.toUpperCase()}</h1>;
}

function ParagraphHelloWorld() {
  const text = "ini adalah paragraf";

  return <p className="content">{text.toLowerCase()}</p>;
}
