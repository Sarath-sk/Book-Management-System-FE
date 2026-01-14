import {useEffect, useState } from "react";
import Cards from "../components/Cards/Cards";
import "./Home.css"
import {useOutletContext } from "react-router-dom";


const Home = () =>{
    const {userDetail, count, loading} = useOutletContext();
    const [dateTime, setDateTime] = useState(new Date());

    // for rendering current time and date
    useEffect(()=>{
        const timer = setInterval(()=>{
            setDateTime(new Date());
        }, 1000);
        return ()=> clearInterval(timer);
    }, []);

    const datePart = dateTime.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    const weekdayPart = dateTime.toLocaleDateString('en-US', { weekday: 'long' });

    const timePart = dateTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    
    return(
        <div className="body-box">
            <div className="body-container">
                <div>
                    <div className="user-profile">
                        <h3>{loading?"Loading":`Hello, ${userDetail.name.charAt(0).toUpperCase() + userDetail.name.slice(1).toLowerCase()}!`}</h3>
                        <p>{datePart} | {weekdayPart} {timePart}</p>
                    </div>
                </div> 
                <div className="cards-section">
                    <Cards image="/Total_books.jpg" count={count.total} title="Total Books" altTitle="Total Books"/>
                    <Cards image={"chdb"} count={count.issued} title={"Total Issued"}/>
                    <Cards image={"chdb"} count={count.avaialbe} title={"Available Books"}/>
                    <Cards image={"chdb"} count={5} title={"Listed Categories"}/>
                </div>
            </div>
            
        </div>
    )
}


export default Home