let RandNum=()=>{
    return Math.floor(Math.random()*10)
}

let Num=(n)=>{
    let num=[];
   for(let i=0;i<n;i++){
    num[i]=RandNum()
}
return num
}

let isWinning=(arr,winC)=>{
   let sum =arr.reduce((a,curr)=>a+curr,0);
   return sum===winC;
}
export {Num,isWinning};