function Section_1({ item }) {
  let { image, title, btn } = item;

  return (
    <>
          <article className="card-inspiration">
            <div className="img-placeholder">
              <img className="section_1-img" src={image} alt={title} />
            </div>
            <h3>{title}</h3>
            <a href="#living-room" className="link-btn">
              {btn}
            </a>
          </article>
    </>
  );
}

export default Section_1;
