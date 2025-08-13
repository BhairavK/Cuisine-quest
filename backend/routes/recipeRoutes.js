import express from 'express';
import multer from 'multer';
import path from 'path';
import Recipe from '../models/Recipe.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

// POST /api/recipes - Create a new recipe
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { title, ingredients, instructions, tags } = req.body;

    const newRecipe = new Recipe({
      title,
      ingredients,
      instructions,
      tags: JSON.parse(tags), // Expecting a JSON string
      image: req.file ? req.file.filename : null,
      createdBy: req.user.id
    });

    await newRecipe.save();
    res.status(201).json({ message: 'Recipe created', recipe: newRecipe });
  } catch (err) {
    res.status(500).json({ message: 'Error creating recipe' });
  }
});

// GET /api/recipes - Fetch all recipes
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find().populate('createdBy', 'username');
    res.status(200).json(recipes);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching recipes' });
  }
});

export default router;
