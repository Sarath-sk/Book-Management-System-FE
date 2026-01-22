import {useEffect, useState } from "react";
import Cards from "../components/Cards/Cards";
import "./Home.css"
import {useOutletContext } from "react-router-dom";


const Home = () =>{
    const {userDetail, count, loading, isAdmin, users} = useOutletContext();
    const [dateTime, setDateTime] = useState(new Date());
    const [quote, setQuote] = useState({ q: "Loading...", a: "" });
    const [load, setLoad] = useState(false);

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

    const generateQuote = async () =>{
        setLoad(true);
        try{
            const proxyUrl = "https://api.allorigins.win/get?url=";
            const targetUrl = encodeURIComponent("https://zenquotes.io/api/random");
        
            const response = await fetch(proxyUrl + targetUrl);
            const data = await response.json();
            const quoteArray = JSON.parse(data.contents);
            setQuote({
                q: quoteArray[0].q,
                a: quoteArray[0].a
            });
        }catch (error) {
            console.error("Error fetching ZenQuote:", error);
            // setQuote({ q: "The only way to do great work is to love what you do.", a: "Steve Jobs" });
        } finally {
            setLoad(false);
        }
    }

    useEffect(() => {
        generateQuote();
    }, []);
    
    return(
        <div className="body-box">
            <div className="body-container">
                <div>
                    <div className="user-profile">
                        <h3>{loading?"Loading":`Hello, ${userDetail.name.charAt(0).toUpperCase() + userDetail.name.slice(1).toLowerCase()}!`}</h3>
                        <p>{datePart} | {weekdayPart} {timePart}</p>
                    </div>
                </div>
                <div className="quote-card">
                    <h4>{quote.q}</h4>
                    <p>-{quote.a}</p>
                </div>
                <div className="cards-section">
                    <Cards image="/TotalBooks.png" count={count.total} title="Total Books" altTitle="Total Books"/>
                    {isAdmin==="admin" && <Cards image="/users.png" count={users.length} title={"Total Users"}/>}
                </div>
            </div>
            
        </div>
    )
}


export default Home