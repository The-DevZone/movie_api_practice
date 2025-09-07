import Movie from "../models/movies.model.js"

export const createMovie = async (req, res) => {
    try {
        const { title, description, genre, releaseDate, rating, isAvailable } = req.body;

        // 1️⃣ Required field check
        if (!title || !description || !genre || !releaseDate || rating === undefined) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided",
            });
        }

        // 2️⃣ Duplicate check
        const existingMovie = await Movie.findOne({ title });
        if (existingMovie) {
            return res.status(409).json({
                success: false,
                message: "Movie with this title already exists",
            });
        }

        // 3️⃣ Create movie
        const movie = await Movie.create(req.body);

        // 4️⃣ Response
        res.status(201).json({
            success: true,
            message: "Movie created successfully",
            data: movie, // ✅ direct movie object bhej diya (simple)
        });

    } catch (error) {
        console.error("❌ Error creating movie:", error.message);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();  // yeh array of documents return karega

        if (!movies) {
            res.status(400).json({
                success: false,
                massage: "Movie not found",
            })
        }

        res.status(200).json({
            success: true,
            count: movies.length,
            data: movies,
        });
    } catch (error) {
        console.error("❌ Error fetching movies:", error.message);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// update movies api

export const updateMovie = async (req, res) => {
    try {
        const { id } = req.params
        console.log(id)

        const updatedMovie = await Movie.findByIdAndUpdate(
            id,
            req.body, {
            new: true,      // 🔥 return updated doc
            runValidators: true // 🔥 validate schema rules

        })

        if (!updatedMovie) {
            res.status(400).json({
                success: false,
                message: "Movie not found",
            })
        }

        res.status(201).json({
            success: true,
            message: "Movie updated succesfully",
            data: updateMovie
        })
    } catch (error) {
        // console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server problem ",
            error: error.message

        })
    }
}


export const getSingleMovie = async (req, res) => {
    const { id } = req.params
    const movie = await Movie.findById(id)
    console.log(movie)



    res.status(200).json({
        success: true,
        message: "fetch single movie successfully",
        data: movie
    })
}

// delete movie by id 

export const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedMovie = await Movie.findByIdAndDelete(id)

        if (!deletedMovie) {
            res.status(400).json({
                success: false,
                massage: "Movie not found",
            })
        }

        res.status(201).json({
            success: true,
            message: "Movie delete successfull",
            data: deletedMovie
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            err: err.message

        })
    }
}


export const getMoviesByGenre = async (req, res) => {
    try {
 const { genre } = req.query

    if (!genre) {
        res.status(400).json({
            success: false,
            message: `searchMoviesByGenre is required ${genre}`,
        })
    }

    const movies = Movie.find({ genre: { $regex: genre, $option: "i" } })

    if (movies.length = 0) {
        res.status(400).json({
            success: fale,
            message: "genre movies not found "
        })
    }


    res.status(201).json({
        success: true,
        message: "genre movie found succes fully",
        data: movies
    })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server problem ",
            error: error.message

        })
    }
   
}