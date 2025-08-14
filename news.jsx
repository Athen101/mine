import React,{useState} from 'react';
const NewsLetter=()=>{
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[subscribed,setSubscribed]=useState(false);

    const handleSubmit=(e)=>{
        e.preventDefault();
        setSubscribed(true);
    }

    return(
        <div className='news'>
            {!subscribed?(
                    <form onSubmit={handleSubmit}>
                        <h3>signup for NewsLetter</h3>
                        <input type='text' value={name} onChange={(e)=>setName(e.target.value)}/><br/>
                        <input type='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
                        <button type='submit'>subscribe</button>
                    </form>
            ):(
                <h3>thank you {name}</h3>
            )
            };
        </div>
    )
};

export default NewsLetter;