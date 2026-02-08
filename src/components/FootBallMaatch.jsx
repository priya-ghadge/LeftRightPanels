import { useState } from "react"

const FootBallMatch = () => {
    const [year,setYear] = useState()
    const [data, setData] = useState({})
    function yearSet(val) {
        setYear(val)
        fetchData(val)
    }


    async function fetchData (val) {
        const query = `https://dummy.com?year=${val}`
        const data = await fetch(query)
        const response = await data.json()
        setData(response)
    }

    const yearList = [2011,2012,2013,2014,2015,2016,2017]

    return(
        <>
        <h1>Football Match history by year</h1>
        <div className="mainContainer">
                <ul className="yearContainer">
                {yearList.map((item,index) => {
                    return(
                        <li key={index} className={year === item ? "selected": "yearList"} onClick={() => yearSet(item)}>{item}</li>
                    )
                })}
                </ul>
            <div className="rightContainer">
                {Object.entries(data).length > 0 && data.total > 0 ? 
                    <div>
                        <ul className="yearContainer">
                            {data.data.map((item,index) => {
                                return(
                                    <li key={index} className="yearList">{item.winner} won {item.name} matches</li>
                                )
                            })}
                        </ul>
                    </div> :
                    <div style={{padding:  '10px 10px', marginTop: '20px'}}>No Match History</div>}
            </div>
        </div>
                </>
    )
}

export default FootBallMatch



