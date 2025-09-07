import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,              // ❌ "String" मत लिखो → सिर्फ String
            required: [true, "Movie title is required"],
            trim: true,                // spaces remove कर देगा
            unique: true,              // हर movie का नाम unique होगा
            minlength: 2,
            maxlength: 100,
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            maxlength: 500,
        },
        genre: {
            type: String,
            required: true,
            enum: ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance"], // fixed list
        },
        releaseDate: {
            type: Date,
            required: true,
        },
        image: {
            type: String,
            required: true,
            default: "https://via.placeholder.com/300", // fallback image
        },
        rating: {
            type: Number,
            min: 0,
            max: 10,
            default: 0,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },

    },
    {
        timestamps: true, // ✅ automatic createdAt & updatedAt
    }
);


const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
