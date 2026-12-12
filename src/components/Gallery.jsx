function Gallery ({data}) {
    console.log(data);
  return (
    <ul>{data.map((item) =>{
        return (
            <li key={item.id}>
                <img width="300" src={item.url} alt={item.title} />
                <h2>{item.title}</h2>
                <p>{item.price}</p>
                <p>{item.author.tag}</p>
                <p>{item.quantity}</p>
            </li>
        )

    })}</ul>
  );
}
export default Gallery;