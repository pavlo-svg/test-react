import "./App.css";

const text = "Hello";
const message = "World";
const imges =
  "https://lh3.googleusercontent.com/TNijZW_Gp9MZ3eqXkve0YWDEiHV-a2IpSpD6IJzrV3Y76GJcLEyzX2regTLemXzBHbHVqkKuxnnWDT34Cp4sNh-Y=s60";
const test = "qwerty";

const user = {
  name: "Pavlo",
  age: 20,
  city: "Lviv",
};

const linkfacebook = "https://www.facebook.com/";

function App() {
  const names = ["Pavlo", "Oleg", "Vlad", "Dima"];





  return (
    <>   
      <ul>
        {names.map((item) => {
          return (
            <li>
              <p>{item}</p>
            </li>
          );
        })}
      </ul>
      <h1>{text}</h1>
      <p>{message}</p>
      <img width="300" src={imges} alt={test} />
      <p>
        {user.name}, {user.age}, {user.city}
      </p>
      <a href={linkfacebook} target="_blank" rel="noopener noreferrer">
        Visit our Facebook page
      </a>
      <p>{2 + 2}</p>
    </>
  );

}
export default App;
