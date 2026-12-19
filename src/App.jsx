import CardList from "./components/CardList";
import Section from "./components/Section";
import Title from "./components/Title";
import Gallery from "./components/Gallery";
import GalleryItem from "./components/GalleryItem";
import painitings from "../paintings.json";
import students from "../daten.json"
import StundensList from "./components/stundens/StundensList";
import "./App.css";



// const text = "Hello";
// const message = "World";
// const imges =
//   "https://lh3.googleusercontent.com/TNijZW_Gp9MZ3eqXkve0YWDEiHV-a2IpSpD6IJzrV3Y76GJcLEyzX2regTLemXzBHbHVqkKuxnnWDT34Cp4sNh-Y=s60";
// const test = "qwerty";

// const user = {
//   name: "Pavlo",
//   age: 20,
//   city: "Lviv",
// };

// const linkfacebook = "https://www.facebook.com/";

function App() {
  
  // const names = ["Pavlo", "Oleg", "Vlad", "Dima"];

  //    const phones = [
  //   { id: 1, name: "iPhone 12", price: 999 },
  //   { id: 2, name: "Samsung Galaxy S21", price: 899 },
  //   { id: 3, name: "Google Pixel 5", price: 699 },
  //   { id: 4, name: "OnePlus 9", price: 729 },
  //   { id: 5, name: "Xiaomi Mi 11", price: 749 },
  //   { id: 6, name: "Sony Xperia 1 II", price: 1199 },
  //   { id: 7, name: "LG Velvet", price: 599 },
  //   { id: 8, name: "Motorola Edge Plus", price: 999 },
  //   { id: 9, name: "Nokia 8.3", price: 699 },
  //   { id: 10, name: "Asus ROG Phone 5", price: 999 },
  // ];

  return (
    <>

<StundensList stundents={students}/>
  



















    {/* //components */}
    
{/* <Title text = "Заголовок перво страницы"/> */}
{/* 
    <Section css = "section1">
    <Title text = "Заголовок первой страницы"/>
    </Section>
    <Section css = "section2">
    <Title text = "Заголовок второй страницы"/>
    </Section>
    <Section css = "section3">
    <Title text = "Заголовок третьей страницы"/>
    </Section>
    <Section css = "section4">
    <Title text = "Заголовок четвертой страницы"/>
    </Section>
    <Section css = "section4">
    <Title text = "Заголовок четвертой страницы"/>
    <CardList data={phones}/>
    </Section>
    
   
 */}





















    {/* //components */}
    
{/* <Title text = "Заголовок перво страницы"/> */}
{/* 
    <Section css = "section1">
    <Title text = "Заголовок первой страницы"/>
    </Section>
    <Section css = "section2">
    <Title text = "Заголовок второй страницы"/>
    </Section>
    <Section css = "section3">
    <Title text = "Заголовок третьей страницы"/>
    </Section>
    <Section css = "section4">
    <Title text = "Заголовок четвертой страницы"/>
    </Section>
    <Section css = "section4">
    <Title text = "Заголовок четвертой страницы"/>
    <CardList data={phones}/>
    </Section>
    
   
 */}










      {/* <ul>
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
      <p>{2 + 2}</p> */}
    </>
  );

}

export default App;
