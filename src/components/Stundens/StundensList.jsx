
const StundenstList = ({ students }) => {
    return (
        <ul>
            {students.map((item)=>{
               
                  return <StundenstItem key ={item.id} item={item}/>

                
            })}
        </ul>
    )
}
export default StundenstList