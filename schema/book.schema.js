const { Schema, model } = require("mongoose");

const Book = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      minlength: [2, "Title must be at least 2 characters"],
      maxlength: [200, "Title must be at most 200 characters"],
      trim: true
    },
    pages: {
      type: Number,
      required: true,
      min: [1, "A book must have at least 1 page"]
    },
    publishedYear: {
      type: Number,
      required: true,
      min: [1800, "Year must be after 1800"],
      max: [new Date().getFullYear(), "Year cannot be in the future"]
    },
    publishedHome: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      minlength: [10, "Description must be at least 10 characters"],
      trim: true
    },
    genre: {
      type: String,
      required: true,
      enum: {
        values: ["Comedy", "Harror"],
        message: "{VALUE} bunday qiymat qabul qilinmaydi"
      }
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "author",
      required: [true, "Author is required"]
    },
    imageUrl: {
      type: String,
      required: true,
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

const BookSchema = model("book", Book);
module.exports = BookSchema;