import Product from './Product'
function ProductTab(){
    let styles={
        display:'flex',
        flexWrap:'wrap'
    }
    return (
        <>
        <div style={styles}> 
        <Product title="Logitech Mx Master" idx={0}/>
        <Product title="Apple Pencil (2nd Gen)" idx={1} />
        <Product title="Sebronics Zeb-transformer" idx={2} />
        <Product title="Petronics Toad 23" idx={3} />
        </div>
        </>
    )
}

export default ProductTab;