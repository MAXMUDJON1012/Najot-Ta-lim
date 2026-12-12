function Section_2({ item }) {
  const { image, title, text, btn } = item;

  return (
    <article className="card-new">
      <div className="new-img-box">
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href="#living-room" className="new-link-btn">
        {btn}
      </a>
    </article>
  );
}

export default Section_2;
