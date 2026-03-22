import Price from './Product/Price'
function Product({title,idx}){
    let oldPrices =['12,495','11,980','1,599','599'];
    let newPrices =['8,999','9,199','899','278'];
    let desc= ['hiii', 'Gooooo','Wowwwww','Niceeeee']
    return (
        <>
        <div className="prod">
        <h4>{title}</h4>
        <p>{desc[idx]}</p>
        <Price oldPrice = {oldPrices[idx]} newPrice={newPrices[idx]} />
        </div>
        </>
    );
}
export default Product;