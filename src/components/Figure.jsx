//Figure
function Figure({ data: { title, url, desc } }) {
  return (
    <figure>
      <img alt={title} src={url} />
      <figcaption>{desc}</figcaption>
    </figure>
  );
}

export default Figure;
