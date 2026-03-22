import { useState } from 'react';
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
export default function Weather(){
    let [info,setInfo] = useState()

    let updateInfo=(data)=>{
        setInfo(data);
    }

    return(<>
     <SearchBox  updateInfo={updateInfo}/>
     <InfoBox info={info}/>
    </>)
}