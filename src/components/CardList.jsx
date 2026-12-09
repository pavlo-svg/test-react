function CardList({data}) {
    return (
      <ul>{data.map((item)=>{
        return (
            <li>
                <h3>{item.name}</h3>
                <p>{item.price}</p>
            </li>
        )
      })}</ul>
    )
}


export default CardList;