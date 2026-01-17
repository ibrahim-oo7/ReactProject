import { useSelector } from "react-redux";
import {BookOpen,Clock,Calendar} from "lucide-react"

export default function StatsCards(){
    const {stats}=useSelector(state=>state.dashboard)

    const statsCards=[
        {
            icon:<BookOpen size={24}/>,
            title:"Completed Course",
            value:stats.completeCourse,
            color:"#3b82f6"
        },
        {
            icon:<Clock size={24}/>,
            title:"In Progress",
            value:stats.inProgressCourse,
            color:"#15BE6A"
        },
        {
            icon:<Calendar size={24}/>,
            title:"UpComing",
            value:stats.upComing,
            color:"#f6ea3b"
        },

    ]
    return(
        <div className="StatsCards-list">
            {statsCards.map((stat,index)=>(
                <div className="StatsCards"key={index}>
                    <div className="icon-stat">{stat.icon}</div>
                    <h3>{stat.value}</h3>
                    <p>{stat.title}</p>
                </div>
            ))}
        </div>
    )
}