import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext =createContext(null)

export const DataProvider=({children})=>{
    const[data,setData]=useState()

    // fatching all product from api 
    const fetchAllproducts = async()=>{
        try {
            const res = await axios.get("https://dummyjson.com/products?limit=192")
            console.log(res);
            const productData = res.data.products
            setData(productData)
            
        } catch (error) {
            console.log(error);
            
        }
    } 
    const getUniquecategory =(data,property) =>{
    let newVal = data?.map((curlen)=>{
        return curlen[property]
    })
    newVal=["All",...new Set(newVal)]
    return newVal
  } 
  const categoryOnlyData=getUniquecategory(data,'category')
  const brandOnlyData=getUniquecategory(data,'brand')

    return<DataContext.Provider value={{data,setData,fetchAllproducts,categoryOnlyData,brandOnlyData}}>
        {children}
    </DataContext.Provider>
}


export const getData =()=>useContext(DataContext)




