function Price({oldPrice,newPrice}){
    let styles ={
        textDecoration: 'line-through'
    };
    return(
        
        <>
        <span style={styles} >{oldPrice}</span>
        &nbsp;   &nbsp;   &nbsp;
        <span>{newPrice}</span>
        </>
    )
}
export default Price;