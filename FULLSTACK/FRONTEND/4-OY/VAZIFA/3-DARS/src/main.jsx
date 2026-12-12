import Section_1 from "./Section_1.jsx";
import Section_2 from "./Section_2.jsx";
import Section_3 from "./Section-3.jsx";
import Rooms from "../data/Section_1-data.js";
import products from "../data/Products.js";
import BlackDay from "../data/Section-3-data.js";

function Main() {
  return (
    <>
      <section className="section container">
        <h2 className="section-title">
          Get Some Inspiration From Our Refreshing Ideas
        </h2>
        <div className="grid-2">
          {Rooms.map((item) => {
            return <Section_1 key={item.id} item={item}></Section_1>;
          })}
        </div>
      </section>
      <section className="section container products">
        <h2 className="section-title">Looking For What's New In Store?</h2>
        <div className="grid-3">
          {products.map((item) => {
            return <Section_2 key={item.id} item={item}></Section_2>;
          })}
        </div>
      </section>
      <section className="section container">
        {BlackDay.map((item) => {
          console.log(item.image);

          return <Section_3 key={item.id} item={item}></Section_3>;
        })}
      </section>
      
    </>
  );
}

export default Main;
