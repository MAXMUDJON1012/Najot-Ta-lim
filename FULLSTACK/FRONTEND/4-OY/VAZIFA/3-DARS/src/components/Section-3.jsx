function Section_3({item}) {
  let { title, text } = item;
  
  return (
    <div className="promo-banner">
      <div className="promo-left">
        <img src="src/assets/blackFriday.jpg" alt={title} />
      </div>

      <div className="promo-right">
        <h3 className="promo-title">{title}</h3>
        <p className="promo-subtitle">{text}</p>
      </div>
    </div>
  );
}

export default Section_3;
