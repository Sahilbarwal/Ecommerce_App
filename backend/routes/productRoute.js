import express from 'express'
import { listProducts, addProduct, removeProduct, singleProduct } from '../controllers/productController.js'

const productRouter = express.Router();

productRouter.post('/add')