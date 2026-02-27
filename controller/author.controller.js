const CustomErrorhandler = require("../error/custom-error.handler");
const AuthorSchema = require("../schema/author.schema");

// Barcha authorlarni olish
const getAllAuthors = async (req, res, next) => {
  try {
    const authors = await AuthorSchema.find();
    res.status(200).json(authors);
  } catch (error) {
    next(error)
  }
};

const search = async (req, res, next) => {
  try {
    const {searchingValue} = req.query
    const result = await AuthorSchema.find({
      fullName: {$regex: searchingValue, $options: "i"},
  
    });
    res.status(200).json(result);
  } catch (error) {
    next(error)
  }
};

// Yagona authorni olish
const getOneAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const foundedAuthor = await AuthorSchema.findById(id);
    if (!foundedAuthor) {
     throw CustomErrorhandler.NotFound("Author not found")
    }
    res.status(200).json(foundedAuthor);
  } catch (error) {
    next(error)
  }
};

// Author qo‘shish
const addAuthor = async (req, res, next) => {
  try {
    const { fullName, birthDate, deathDate, bio, work, period, imageUrl} = req.body;

    const newAuthor = await AuthorSchema.create({
      fullName,
      birthDate,
      deathDate,
      bio,
      work,
      period,
      imageUrl
    });

    res.status(201).json(newAuthor);
  } catch (error) {
    next(error)
  }
};

// Authorni yangilash
const updateAuthor = async (req, res, next) => {
  try {
    const { fullName, birthDate, deathDate, bio, work, period, imageUrl } = req.body;
    const { id } = req.params;

    const foundedAuthor = await AuthorSchema.findById(id);
    if (!foundedAuthor) {
       throw CustomErrorhandler.NotFound("Author not found")
    }

    const updatedAuthor = await AuthorSchema.findByIdAndUpdate(
      id,
      { fullName, birthDate, deathDate, bio, work, period, imageUrl },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedAuthor);
  } catch (error) {
    next(error)
  }
};

// Authorni o‘chirish
const deleteAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const foundedAuthor = await AuthorSchema.findById(id);
    if (!foundedAuthor) {
       throw CustomErrorhandler.NotFound("Author not found")
    }

    await AuthorSchema.findByIdAndDelete(id);
    res.status(200).json({ message: "Deleted author" });
  } catch (error) {
   next(error)
  }
};

module.exports = {
  getAllAuthors,
  getOneAuthor,
  addAuthor,
  updateAuthor,
  deleteAuthor,
  search
};