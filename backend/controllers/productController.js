import Summer from "../models/summer.js";
import Royal from "../models/royal.js";
import Winter from "../models/winter.js";
import Accessories from "../models/accessories.js";
import { storage } from "../cloudinaryConfig.js";
import multer from "multer";

export const upload = multer({ storage });

const ALL_MODELS = [Summer, Royal, Winter, Accessories];

/**
 * Returns the Mongoose model for a given category string.
 * @param {string} category
 * @returns {import("mongoose").Model | null}
 */
function getModelByCategory(category) {
  switch ((category || "").toLowerCase()) {
    case "summer":      return Summer;
    case "winter":      return Winter;
    case "royal":       return Royal;
    case "accessories": return Accessories;
    default:            return null;
  }
}

/**
 * Converts a comma-separated string to a trimmed string array.
 * If the value is already an array, returns it unchanged.
 * @param {string | string[] | undefined} value
 * @returns {string[]}
 */
function parseArrayField(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

/**
 * Normalises array fields on a plain product object for consistent frontend shape.
 * Joins all known array fields into comma-separated strings.
 * @param {object} obj
 * @returns {object}
 */
function normaliseProductObject(obj) {
  const arrayFields = [
    "accessoriesType",
    "summerType",
    "summerStyle",
    "royalType",
    "winterType",
    "winterStyle",
  ];
  for (const field of arrayFields) {
    if (Array.isArray(obj[field])) {
      obj[field] = obj[field].join(", ");
    }
  }
  return obj;
}

// ─────────────────────────────────────────────────────────────
// GET /api/products?category=...&gender=...&summerType=...
// ─────────────────────────────────────────────────────────────
export const getProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const Model = getModelByCategory(category);
    if (!Model) {
      return res.status(400).json({ error: "Invalid or missing category" });
    }

    const filter = {};
    if (category)                     filter.category = category;
    if (req.query.gender)             filter.gender = req.query.gender;
    if (req.query.summerType)         filter.summerType = req.query.summerType;
    if (req.query.summerStyle)        filter.summerStyle = req.query.summerStyle;
    if (req.query.accessoriesType)    filter.accessoriesType = req.query.accessoriesType;
    if (req.query.royalType)          filter.royalType = req.query.royalType;
    if (req.query.winterType)         filter.winterType = req.query.winterType;
    if (req.query.winterStyle)        filter.winterStyle = req.query.winterStyle;

    const products = await Model.find(filter);
    res.json(products.map((p) => normaliseProductObject(p.toObject())));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/products/search?q=...
// ─────────────────────────────────────────────────────────────
export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: "Query parameter 'q' is required" });
    }

    const regex = new RegExp(q, "i");
    const responses = await Promise.all(
      ALL_MODELS.map((Model) => Model.find({ title: { $regex: regex } }))
    );

    const results = responses.flat();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/products/:id
// ─────────────────────────────────────────────────────────────
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    for (const Model of ALL_MODELS) {
      const product = await Model.findById(id);
      if (product) {
        return res.json(normaliseProductObject(product.toObject()));
      }
    }
    res.status(404).json({ error: "Product not found" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/products  (with image upload)
// ─────────────────────────────────────────────────────────────
export const createProduct = async (req, res) => {
  try {
    let { title, price, oldPrice, category, gender,
          accessoriesType, summerType, summerStyle, royalType, winterType, winterStyle } = req.body;

    if (!title || !price || !category || !req.file) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Normalise comma-separated strings into arrays per category
    if (category === "accessories") accessoriesType = parseArrayField(accessoriesType);
    if (category === "summer")      { summerType = parseArrayField(summerType); summerStyle = parseArrayField(summerStyle); }
    if (category === "winter")      { winterType = parseArrayField(winterType); winterStyle = parseArrayField(winterStyle); }
    if (category === "royal")       royalType = parseArrayField(royalType);

    const image = req.file.path; // Cloudinary URL
    const Model = getModelByCategory(category);

    if (!Model) {
      return res.status(400).json({ error: "Invalid category" });
    }

    const productData = { title, price, oldPrice, category, gender, image };
    if (category === "accessories") productData.accessoriesType = accessoriesType;
    if (category === "summer")      { productData.summerType = summerType; productData.summerStyle = summerStyle; }
    if (category === "winter")      { productData.winterType = winterType; productData.winterStyle = winterStyle; }
    if (category === "royal")       productData.royalType = royalType;

    const product = new Model(productData);
    await product.save();

    res.status(201).json({ message: "Product added!", product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─────────────────────────────────────────────────────────────
// PUT /api/products/:id  (with optional image upload)
// ─────────────────────────────────────────────────────────────
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    let { title, price, oldPrice, category, gender,
          summerType, summerStyle, accessoriesType, royalType, winterType, winterStyle } = req.body;

    // Normalise comma-separated strings into arrays per category
    if (category === "accessories") accessoriesType = parseArrayField(accessoriesType);
    if (category === "summer")      { summerType = parseArrayField(summerType); summerStyle = parseArrayField(summerStyle); }
    if (category === "winter")      { winterType = parseArrayField(winterType); winterStyle = parseArrayField(winterStyle); }
    if (category === "royal")       royalType = parseArrayField(royalType);

    let foundProduct = null;
    let Model = null;

    for (const M of ALL_MODELS) {
      const p = await M.findById(id);
      if (p) { foundProduct = p; Model = M; break; }
    }

    if (!foundProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (req.file) foundProduct.image = req.file.path;

    foundProduct.title    = title;
    foundProduct.price    = price;
    foundProduct.oldPrice = oldPrice;
    foundProduct.category = category;
    foundProduct.gender   = gender;

    if (category === "accessories") foundProduct.accessoriesType = accessoriesType;
    if (category === "summer")      { foundProduct.summerType = summerType; foundProduct.summerStyle = summerStyle; }
    if (category === "winter")      { foundProduct.winterType = winterType; foundProduct.winterStyle = winterStyle; }
    if (category === "royal")       foundProduct.royalType = royalType;

    await foundProduct.save();
    res.json({ message: "Product updated", product: foundProduct });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─────────────────────────────────────────────────────────────
// DELETE /api/products/:id
// ─────────────────────────────────────────────────────────────
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    for (const Model of ALL_MODELS) {
      const product = await Model.findById(id);
      if (product) {
        await product.deleteOne();
        return res.json({ message: "Product deleted" });
      }
    }
    res.status(404).json({ error: "Product not found" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete product" });
  }
};