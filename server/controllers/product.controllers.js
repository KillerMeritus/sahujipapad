import mongoose from "mongoose";
import productModel from "../model/product.model.js";

const productFields = (body) => {
    const fields = ["name", "description", "price", "category", "image", "stock"];
    return Object.fromEntries(fields.filter(key => body?.[key] !== undefined)
        .map(key => [key, body[key]]));
};

const createProduct = async (req, res) => {
    try {
        const productData = productFields(req.body);

        if (req.file) {
            productData.image = req.file.path || req.file.secure_url;
        }

        if (productData.price !== undefined) {
            productData.price = Number(productData.price);
        }

        if (productData.stock !== undefined) {
            productData.stock = Number(productData.stock);
        }

        if (!productData.image) {
            return res.status(400).json({
                message: "Product image is required (either file upload or image URL)"
            });
        }

        const product = await productModel.create(productData);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({
            message: err.message || "Failed to create product",
            error: err
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const updateData = productFields(req.body);

        if (req.file) {
            updateData.image = req.file.path || req.file.secure_url;
        }

        if (updateData.price !== undefined) {
            updateData.price = Number(updateData.price);
        }

        if (updateData.stock !== undefined) {
            updateData.stock = Number(updateData.stock);
        }

        const product = await productModel.findOneAndUpdate(
            { _id: req.params.id, archivedAt: null },
            updateData,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(400).json({
            message: err.message || "Failed to update product",
            error: err
        });
    }
};

const getProducts = async (req, res) => {
    try {
        const filter = { archivedAt: null };

        const { search, category , sort } = req.query;

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        let query = productModel.find(filter);

        if (sort === "price_asc") {
            query = query.sort({ price: 1 });
        }

        if (sort === "price_desc") {
            query = query.sort({ price: -1 });
        }

        const products = await query;




        res.status(200).json(products);
    } catch (err) {
        res.status(500).json(err);
    }
};

const getProduct = async (req, res) => {
    try {
        const product = await productModel.findOne({ _id: req.params.id, archivedAt: null });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
};

const deleteProduct = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await productModel.findByIdAndUpdate(req.params.id, {
        $set: { archivedAt: new Date(), stock: 0 }
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.sendStatus(204);
};

export { createProduct, getProducts, getProduct, updateProduct, deleteProduct };