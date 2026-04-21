const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        console.log('Products retrieved from DB:', products); // Add this to check
        res.status(200).json(products);
    } catch (e) {
        console.error('Error retrieving product details:', e);
        res.status(500).send("Internal Server Error");
    }
});
// Add new Product
router.post('/', async (req, res) => {
    try{
        const newProduct = new Product(req.body);
        const saveData = await newProduct.save();
        res.status(201).json(saveData);
    }catch (e){
        console.log("Error fetching from MongoDB" ,e);
        res.status(500).send("Internal Server Error");
    }
});
// update a Product
router.put('/:id', async (req, res)=>{
    const productId = req.params.id;
    try{
        const updateProduct = await Product.findByIdAndUpdate(productId,req.body,{
            new:true,
            runValidators:true
        });
        res.status(200).json(updateProduct);
    }catch(e){
        res.status(500).send("Internal Server Error");
    }
});
// remove Product
router.delete('/:id', async (req, res)=>{
    const productId = req.params.id;
    try{
        const deleteProduct = await Product.findByIdAndDelete(productId,req.body,{
            new:true,
            runValidators:true
        });
        res.status(200).send(); //not content
    }catch(e){
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;
