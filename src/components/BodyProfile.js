import React, { useEffect, useState } from 'react'

function BodyProfile(){
    const [profile, SetProfile] = useState([]);
    const [numberOfprofile, setnumberOfprofile] = useState("");

    async function generateProfile(count) {
        try{
            const response = await fetch(`https://api.github.com/users?since=${1+Math.random()*1000}&per_page=${count}`);
            const data = await response.json();
            SetProfile(data);
        }
        catch(error){
            console.error("Error fetching profiles:", error);
        }

    }

    useEffect(()=>{
        generateProfile(10)
    },[]);
    
    return (
        <div>
            <input type='text' placeholder='Profile number' value={numberOfprofile} onChange={(e)=>setnumberOfprofile(e.target.value)}/>
            <button onClick={()=>generateProfile(Number(numberOfprofile))} type='submit'>Search</button>
            <div className='Profile'>
                {
                    profile.map((value)=>{
                        return (
                            <div key={value.id} className='card'>
                                <img src={value.avatar_url}/>
                                <h1>Name: {value.login}</h1>
                                <a href={value.html_url} target='_blank'>Profile</a>
                            </div>
                        )
                    })
                }

            </div>
        </div>
    )
}

export default BodyProfile;
