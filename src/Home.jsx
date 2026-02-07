import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Home = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([])
    const [category, setCategory] = useState("all")
    const [maxPrice, setMaxPrice] = useState("")
    const [search, setSearch] = useState("")

    const getAllProducts = async () => {
        try {
            const response = await axios.get('https://fakestoreapi.com/products');
            setProducts(response.data)
            setFilteredProducts(response.data)
        } catch (error) {
            console.log(error);

        }
    }

    const categories = ["all", "women's clothing", "electronics", "jewelery", "men's clothing"]
    useEffect(() => {
        getAllProducts()
    }, [])

    useEffect(() => {
        let updatedProducts = products
        // if (search.trim() !== "") {
        //     updatedProducts = updatedProducts.filter((product) => {
        //         return product.title.toLowerCase().includes(search.toLowerCase())
        //     })
        // }
        // if(category !== "all"){
        //     updatedProducts = updatedProducts.filter((product)=> {
        //         return product.category === category
        //     })
        // }
 
        if(search.trim() !== ""){
            updatedProducts = updatedProducts.filter((product)=>{
                return product.title.toLowerCase().includes(search.toLowerCase())
            })
        }

        if(category !== "all"){
            updatedProducts = updatedProducts.filter((product)=>{
                return product.category === category
            })
        }

        if(maxPrice !== ""){
            updatedProducts = updatedProducts.filter((product) =>{
                return product.price <= maxPrice
            })
        }

        setFilteredProducts(updatedProducts)
    }, [search, products, category, maxPrice])

    console.log(search);
    


    return (
        <div>
            <div className="container mt-5">
                <div className="row mt-5">
                    <div className="col-lg-4 col-sm-6 col-12">
                        <select class="form-select form-select-lg mb-3" aria-label=".form-select-lg example" value={category} onChange={(e) => setCategory(e.target.value)}>
                            {
                                categories.map((category) => (
                                    <option value={category}>{category}</option>
                                ))
                            }
                        </select>
                    </div>

                    <div className="col-lg-4 col-sm-6 col-12 price-input">
                        <input type="number" placeholder='Enter your price' value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
                    </div>

                    <div className="col-lg-4 col-sm-6 col-12">
                        <input class="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)}></input>
                    </div>
                </div>
                <div className="row products g-5">
                    {
                        filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div className="col-lg-4 col-sm-6 col-12">
                                    <div class="card my-card p-3" style={{ width: "18rem" }}>
                                        <img src={product.image} class="card-img-top" alt="..." />
                                        <div class="card-body">
                                            <h5 class="card-title">{product.title}</h5>
                                            <p class="card-text">{product.price}</p>
                                            <p class="card-text">{product.category}</p>
                                            <a href="#" class="btn btn-primary">Add To Cart</a>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : <h4>No products</h4>

                    }
                </div>
            </div>
        </div>
    )
}

export default Home
