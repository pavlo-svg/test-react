import { CiStreamOn } from "react-icons/ci";
import { CiWifiOff } from "react-icons/ci";
import { LuUniversity } from "react-icons/lu";
import { MdWoman } from "react-icons/md";
import { FaSnowman } from "react-icons/fa";
import { FaStreetView } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa6";
const StundenstItem = ({ item }) => {
    return (
        <li className="item" key={item.id}>
                        <h2><FaSnowman />{item.name}</h2>
                        <p>{item.age > 40 ? <MdWoman /> : <FaSnowman />}{item.age}</p>
                        <p><LuUniversity />{item.city}</p>
                        <p>
                            {item.isActive ? <CiWifiOff /> : <CiStreamOn />}
                            {item.isActive ? "B meresi" : "ne B meresi"}
                            
                        </p>
                        <ul>
                            {item.skills.map((skill, index)=>{
                                return (
                                    <li className="box" key={index}>
                                        <p>{skill}</p>
                                    </li>
                                )
                            })}
                        </ul>
                        <p><FaStreetView />{item.address.street}</p>
                        <p><FaAddressCard />{item.address.house}</p>
                    </li>
    )
}
export default StundenstItem

