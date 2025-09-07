import express from 'express';
import { createMovie, deleteMovie, getMovies , getSingleMovie, updateMovie } from '../controllers/movies.controller.js';

const router = express.Router();

router.post("/", createMovie);
router.get("/get_Movies", getMovies);
router.put("/:id", updateMovie);
router.get("/:id", getSingleMovie);
router.delete("/:id", deleteMovie);

export default router;