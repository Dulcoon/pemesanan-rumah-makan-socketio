const Menu = require("../models/menu.js");
const fs = require("fs");
const path = require("path");

// CREATE
exports.createMenu = async (req, res) => {
    try {
        const menuData = { ...req.body };

        // If a file was uploaded, save the relative path
        if (req.file) {
            menuData.image = `/uploads/menus/${req.file.filename}`;
        }

        // Convert price to number if it's a string
        if (menuData.price) {
            menuData.price = Number(menuData.price);
        }

        const menu = await Menu.create(menuData);
        res.status(201).json(menu);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// READ ALL (Customer & Admin)
exports.getMenus = async (req, res) => {
    try {
        const menus = await Menu.find().sort({ createdAt: -1 });
        res.json(menus);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// READ ONE
exports.getMenuById = async (req, res) => {
    try {
        const menu = await Menu.findById(req.params.id);
        if (!menu) {
            return res.status(404).json({ message: "Menu not found" });
        }
        res.json(menu);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// UPDATE
exports.updateMenu = async (req, res) => {
    try {
        const menuData = { ...req.body };

        // If a new file was uploaded
        if (req.file) {
            menuData.image = `/uploads/menus/${req.file.filename}`;

            // Delete old image if it exists
            const oldMenu = await Menu.findById(req.params.id);
            if (oldMenu && oldMenu.image) {
                const oldImagePath = path.join(__dirname, "../../", oldMenu.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
        }

        // Convert price to number if it's a string
        if (menuData.price) {
            menuData.price = Number(menuData.price);
        }

        const menu = await Menu.findByIdAndUpdate(
            req.params.id,
            menuData,
            { new: true }
        );
        res.json(menu);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// DELETE
exports.deleteMenu = async (req, res) => {
    try {
        const menu = await Menu.findById(req.params.id);

        // Delete associated image file
        if (menu && menu.image) {
            const imagePath = path.join(__dirname, "../../", menu.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Menu.findByIdAndDelete(req.params.id);
        res.json({ message: "Menu deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
