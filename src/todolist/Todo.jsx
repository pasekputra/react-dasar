export default function Todo({ text, isCompleted, isDeleted = false }) {
  //
  // if (isDeleted) {
  //   return null; //jika is delleted maka tidak akan di tampilkan
  // } else {
  //   //? -> benar,
  //   //: -> salah
  //   return <li>{isCompleted ? <del>{text}</del> : text}</li>;
  // }

  // and consitional
  if (isDeleted) {
    return null; //jika is delleted maka tidak akan di tampilkan
  } else {
    return (
      <li>
        {/* jika isCompleted true maka tampilkan text dengan coretan */}
        {text} {isCompleted && "✅"}
      </li>
    );
  }
}
