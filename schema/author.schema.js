const { Schema, model } = require("mongoose");

const authorSchema = new Schema(
  {
    fullName: {
      type: String,
      required: [true, "Author name is required"],
      minlength: [3, "Name must be at least 3 characters"],
      trim: true,
      set: (value) => value.trim(),
      match: /^[a-zA-Z\s]+$/
    },

    birthDate: {
      type: Date,
      required: [true, "Birth date is required"]
    },

    deathDate: {
      type: Date,
      default: null
    },

    period: {
      type: String,
      required: [true, "Period is required"],
      trim: true
    },

    bio: {
      type: String,
      required: [true, "Biography is required"]
    },

    work: {
      type: String,
      required: [true, "Main work is required"]
    },

    imageUrl: {
      type: String,
      required: [true, "Image URL is required"]
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

module.exports = model("Author", authorSchema);