import News from "../models/News.js";

// @desc    Get top 6 latest news (for home page section)
// @route   GET /api/news/top
// @access  Public
export const getTopNews = async (req, res) => {
  try {
    const news = await News.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .populate("author", "name avatar");
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all news (paginated + optional search/category)
// @route   GET /api/news
// @access  Public
export const getAllNews = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 9;

    const filter = {};
    if (req.query.search) {
      filter.title = { $regex: req.query.search, $options: "i" };
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const count = await News.countDocuments(filter);
    const news = await News.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("author", "name avatar");

    res.json({
      news,
      page,
      pages: Math.ceil(count / limit),
      total: count,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in user's own news (for dashboard)
// @route   GET /api/news/my
// @access  Private
export const getMyNews = async (req, res) => {
  try {
    const news = await News.find({ author: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single news by id
// @route   GET /api/news/:id
// @access  Public
export const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id).populate(
      "author",
      "name avatar bio"
    );
    if (!news) return res.status(404).json({ message: "News not found" });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create news
// @route   POST /api/news
// @access  Private
export const createNews = async (req, res) => {
  try {
    const { title, content, image, category } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const news = await News.create({
      title,
      content,
      image,
      category,
      author: req.user._id,
    });
    res.status(201).json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update news (owner only)
// @route   PUT /api/news/:id
// @access  Private
export const updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });

    if (news.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this news" });
    }

    news.title = req.body.title || news.title;
    news.content = req.body.content || news.content;
    news.image = req.body.image ?? news.image;
    news.category = req.body.category || news.category;

    const updated = await news.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete news (owner only)
// @route   DELETE /api/news/:id
// @access  Private
export const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: "News not found" });

    if (news.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this news" });
    }

    await news.deleteOne();
    res.json({ message: "News removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
