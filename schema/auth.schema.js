const { Schema, model } = require("mongoose");

const authSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username berilishi shart"],
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [30, "Username must be at most 30 characters"],
      trim: true,
      set: (value) => value.trim(),
    },

    email: {
      type: String,
      required: [true, "Email berilishi shart"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email must be valid"]
    },

    password: {
      type: String,
      required: [true, "Password berilishi shart"]
    },

    otp: {
      type: String,
      required: [true, "OTP berilishi shart"]
    },

    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"]
    },

    otpTime: {
      type: Number,
      required: [true, "OTP vaqtini berish shart"]
    }
  },
  {
    versionKey: false,
    timestamps: true
  }
);

module.exports = model("Auth", authSchema);