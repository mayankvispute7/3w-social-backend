const express = require('express');
const Post = require('../models/Post');
const router = express.Router();

// 1. CREATE A POST [cite: 14]
router.post('/create', async (req, res) => {
  try {
    const { username, text, image } = req.body;
    
    // Check that at least text or image is provided [cite: 17]
    if (!text && !image) {
        return res.status(400).json({ message: "Post must have text or image" });
    }

    const newPost = new Post({ username, text, image });
    await newPost.save();

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. GET PUBLIC FEED 
router.get('/feed', async (req, res) => {
  try {
    // Fetch all posts and sort by newest first
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;