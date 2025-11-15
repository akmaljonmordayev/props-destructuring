import "./App.css";
import { Card } from "./componenets/card/Card";

function App() {
  let a = {
    name: "akbar",
    surname: "Islomov",
    age: 45,
    married: false,
  };
  // console.log(a.age);
  // console.log(a.married);
  // console.log(a.surname);
  // console.log(a.name);
  // destructuring

  let { name, age, surname, married } = a;

  console.log(name);
  console.log(age);
  console.log(surname);
  console.log(married);

  return (
    <div className="container">
      <div>
        <h1>Products</h1>
        <div className="cards">
          <Card bgColor={"#CBCBCB"} btnColor={"#A5A5A5"} />
          <Card bgColor={"#5CA7FF"} btnColor={"#FFC700"} />
          <Card bgColor={"#D083FF"} btnColor={"#00FFB2"} />
          <Card bgColor={"#FF99E2"} btnColor={"#FFF500"} />
          <Card bgColor={"#C5C1C7"} btnColor={"#00FFB2"} />
          <Card bgColor={"#5CFF62"} btnColor={"#FFC700"} />
        </div>
      </div>
    </div>
  );
}

export default App;
