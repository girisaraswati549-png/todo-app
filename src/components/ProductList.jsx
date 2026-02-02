import Product from "./product";

const ProductLists = () => {
  const product=[
     {name: "Laptop", price:"$100", available: true},
     {name:"Car", price:"$100", available: false},
      {name:"Mobile", price:"$100", available: true},
      {name:"Bag" ,price:"$100" ,available:true},
      {name:"Shoes", price:"$100", available:true},
];

return(
  <div>
      <h1>My available Products</h1>

      {product.map ((prod) =>{
        return <Product
        name={prod.name}
        price={prod.price}
        available={prod.available}
        />
      })}
    </div>
  );
};


export default ProductLists;
