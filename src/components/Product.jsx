const Product = ({ name, price, available}) => {
    return(
        <div>

             <p className="text-red-500">Product Name: {name}</p>
            <p>Price: ${price}</p>
            <p>Available: {available ? "yes" : "No"}</p>
        </div>
    );
};

export default Product;