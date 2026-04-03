import { useState } from 'react';
import { Box, Typography, Paper, InputBase, IconButton, Avatar, Chip, Button, Divider, Fade } from '@mui/material';
import { Search, DarkModeOutlined, LightModeOutlined, ImageOutlined, EmojiEmotionsOutlined, MenuOutlined, Campaign } from '@mui/icons-material';
import { toast } from 'react-toastify';
import PostCard from '../components/PostCard';

export default function Feed() {
  const currentUser = localStorage.getItem('username') || 'TestUser';

  // ⚡ INTERACTIVE STATES
  const [newPostText, setNewPostText] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("All Post");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ⚡ DUMMY DATA (Since we are offline)
  const [posts, setPosts] = useState([
    {
      _id: 'dummy1',
      username: 'Keshav',
      text: 'Real Earnings. Real Withdrawals. Withdraw from just ₹100 / $1.1 on TaskPlanet!\n\nUPI • Paytm • PayPal • USDT - Opay - Bank supported 🌍\n👉 Read full withdrawal guide + proof...',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop',
      likes: new Array(124).fill('user'),
      comments: new Array(18).fill('user')
    }
  ]);

  const tabs = ["All Post", "For You", "Most Liked", "Most Commented"];

  // ⚡ OFFLINE POST CREATION
  const handleCreatePost = () => {
    if (!newPostText.trim()) return;
    setLoading(true);
    
    setTimeout(() => {
      const newLocalPost = {
        _id: Math.random().toString(),
        username: currentUser,
        text: newPostText,
        likes: [],
        comments: []
      };
      
      setPosts([newLocalPost, ...posts]); // Instantly add to top of feed
      setNewPostText("");
      toast.success("Posted successfully!");
      setLoading(false);
    }, 600); // Small delay to feel realistic
  };

  return (
    <Box sx={{ px: 2, pt: 2, bgcolor: isDarkMode ? '#18191a' : 'transparent', minHeight: '100vh', transition: 'background-color 0.3s' }}>
      
      {/* 🔍 Interactive Search & Dark Mode Section */}
      <Box display="flex" gap={1.5} mb={3} alignItems="center">
        <Paper elevation={0} sx={{ display: 'flex', alignItems: 'center', px: 2, py: 0.5, flex: 1, borderRadius: 8, bgcolor: isDarkMode ? '#242526' : '#e4e6eb', transition: '0.3s' }}>
          <InputBase 
            placeholder="Search promotions, users" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ ml: 1, flex: 1, fontSize: '0.95rem', color: isDarkMode ? '#e4e6eb' : 'inherit' }} 
          />
        </Paper>
        <IconButton onClick={() => toast.info(`Searching for: ${searchQuery}`)} sx={{ bgcolor: 'primary.main', color: 'white', p: 1.2, '&:hover': { bgcolor: 'primary.dark' } }}>
          <Search sx={{ fontSize: 20 }} />
        </IconButton>
        
        {/* Dark Mode Toggle */}
        <IconButton onClick={() => setIsDarkMode(!isDarkMode)} sx={{ bgcolor: isDarkMode ? '#3a3b3c' : '#e4e6eb', p: 1.2, color: isDarkMode ? '#e4e6eb' : '#050505', transition: '0.3s' }}>
          {isDarkMode ? <LightModeOutlined sx={{ fontSize: 20 }} /> : <DarkModeOutlined sx={{ fontSize: 20 }} />}
        </IconButton>
        <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 40, height: 40 }} />
      </Box>

      {/* ✍️ Interactive Create Post Card */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 4, bgcolor: isDarkMode ? '#242526' : 'white', color: isDarkMode ? 'white' : 'inherit', transition: '0.3s' }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6" fontWeight="800">Create Post</Typography>
          <Box display="flex" gap={1} bgcolor={isDarkMode ? '#3a3b3c' : "#f0f2f5"} borderRadius={6} p={0.5}>
            <Chip label="All Posts" color="primary" sx={{ fontWeight: 'bold', borderRadius: 5, height: 28 }} />
            <Typography variant="body2" color="text.secondary" sx={{ px: 1, pt: 0.5, fontWeight: 500 }}>Promotions</Typography>
          </Box>
        </Box>
        
        <InputBase 
          fullWidth placeholder="What's on your mind?" multiline minRows={2} 
          value={newPostText} onChange={(e) => setNewPostText(e.target.value)}
          sx={{ mb: 1, fontSize: '1.1rem', color: isDarkMode ? 'white' : 'inherit' }} 
        />
        
        <Divider sx={{ mb: 1.5, borderColor: isDarkMode ? '#3a3b3c' : '#f0f2f5' }} />
        
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" gap={0.5} alignItems="center">
            <IconButton color="primary" onClick={() => toast.info("Image upload menu opened")}><ImageOutlined /></IconButton>
            <IconButton color="primary" onClick={() => toast.info("Emoji picker opened")}><EmojiEmotionsOutlined /></IconButton>
            <IconButton color="primary"><MenuOutlined /></IconButton>
            <Button startIcon={<Campaign />} sx={{ textTransform: 'none', fontWeight: 'bold', color: '#1976d2' }} onClick={() => toast.success("Promotion settings opened")}>Promote</Button>
          </Box>
          <Button 
            variant="contained" 
            onClick={handleCreatePost}
            disabled={!newPostText.trim() || loading} 
            sx={{ borderRadius: 6, px: 3, textTransform: 'none', fontWeight: 'bold', 
                  bgcolor: newPostText.trim() ? 'primary.main' : (isDarkMode ? '#3a3b3c' : '#e4e6eb'), 
                  color: newPostText.trim() ? 'white' : '#8a8d91' }}
          >
            {loading ? 'Posting...' : 'Post'}
          </Button>
        </Box>
      </Paper>

      {/* 🧭 Interactive Tabs Section */}
      <Box display="flex" gap={1} sx={{ overflowX: 'auto', mb: 2, pb: 1, '&::-webkit-scrollbar': { display: 'none' } }}>
        {tabs.map((tab) => (
          <Chip 
            key={tab} 
            label={tab} 
            onClick={() => setActiveTab(tab)}
            color={activeTab === tab ? "primary" : "default"}
            variant={activeTab === tab ? "filled" : "outlined"}
            sx={{ 
              fontWeight: activeTab === tab ? 'bold' : 500, 
              px: 1, fontSize: '0.85rem', height: 32, cursor: 'pointer',
              bgcolor: activeTab === tab ? 'primary.main' : (isDarkMode ? '#242526' : 'white'),
              color: activeTab === tab ? 'white' : (isDarkMode ? '#e4e6eb' : 'inherit'),
              borderColor: isDarkMode ? '#3a3b3c' : '#e4e6eb'
            }} 
          />
        ))}
      </Box>

      {/* 🧾 Feed Content */}
      <Box sx={{ pb: 4 }}>
        {/* If searching, simulate filtering. Otherwise show all. */}
        {posts.filter(p => p.text.toLowerCase().includes(searchQuery.toLowerCase())).map(post => (
          <Fade in={true} key={post._id}>
            <Box>
              <PostCard post={post} currentUser={currentUser} />
            </Box>
          </Fade>
        ))}
        
        {posts.filter(p => p.text.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
          <Typography textAlign="center" color="text.secondary" mt={4}>No posts found.</Typography>
        )}
      </Box>

    </Box>
  );
}