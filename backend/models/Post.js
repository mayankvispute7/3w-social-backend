const express = require('express');
const Post = require('../models/Post');
const router = express.Router();

// 1. CREATE A POST
router.post('/create', async (req, res) => {
  try {
    const { username, text, image } = req.body;
    if (!text && !image) return res.status(400).json({ message: "Post must have text or image" });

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
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. TOGGLE LIKE
router.put('/like/:id', async (req, res) => {
  try {
    const { username } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Check if user already liked the post
    const index = post.likes.indexOf(username);
    if (index === -1) {
      post.likes.push(username); // Add like
    } else {
      post.likes.splice(index, 1); // Remove like
    }

    await post.save();
    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. ADD COMMENT
router.post('/comment/:id', async (req, res) => {
  try {
    const { username, text } = req.body;
    if (!text) return res.status(400).json({ message: "Comment text is required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ username, text });
    await post.save();

    res.status(200).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;