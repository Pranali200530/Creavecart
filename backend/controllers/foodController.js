import foodModel from "../models/foodModel.js";
import fs from "fs";

// ADD FOOD CONTROLLER
export const addFood = async (req, res) => {
    try {
        console.log("FILE RECEIVED:", req.file);
        console.log("BODY RECEIVED:", req.body);

        if (!req.file) {
            return res.json({ success: false, message: "Image not uploaded" });
        }

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: req.file.filename,
        });

        await food.save();
        res.json({ success: true, message: "Food Added Successfully" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error Adding Food" });
    }
};

// LIST FOOD CONTROLLER
export const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (error) {
        res.json({ success: false, message: "Error Fetching Food" });
    }
};

// REMOVE FOOD CONTROLLER
export const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);

        fs.unlink(`uploads/${food.image}`, () => {});

        await foodModel.findByIdAndDelete(req.body.id);

        res.json({ success: true, message: "Food Removed" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};
