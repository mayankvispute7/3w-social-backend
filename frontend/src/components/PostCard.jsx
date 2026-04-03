import { useState } from 'react';
import { Card, CardHeader, CardContent, CardActions, Avatar, Typography, IconButton, Box, Button, Collapse, Divider, TextField } from '@mui/material';
import { Favorite, FavoriteBorder, ChatBubbleOutline, ShareOutlined, Check } from '@mui/icons-material';

export default function PostCard({ post, currentUser }) {
  const [likes, setLikes] = useState(post?.likes || []);
  const [comments, setComments] = useState(post?.comments || []);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [commentText, setCommentText] = useState("");
  
  // ⚡ New Interactive State: Following
  const [isFollowing, setIsFollowing] = useState(false);

  const hasLiked = likes.includes(currentUser);

  const handleLike = () => setLikes(hasLiked ? likes.filter(u => u !== currentUser) : [...likes, currentUser]);
  const handleComment = () => {
    if (!commentText.trim()) return;
    setComments([...comments, { username: currentUser, text: commentText }]);
    setCommentText(""); 
  };

  const username = post?.username || "Unknown";
  const handle = `@${username.toLowerCase().replace(/\s/g, '')}3w`;
  const text = post?.text || "";
  const image = post?.image;

  return (
    <Card sx={{ mb: 2, borderRadius: 4, overflow: 'hidden' }}>
      <CardHeader
        avatar={<Avatar src={`https://i.pravatar.cc/150?u=${username}`} sx={{ width: 48, height: 48, cursor: 'pointer' }} />}
        action={
          // ⚡ INTERACTIVE FOLLOW BUTTON
          <Button 
            variant={isFollowing ? "outlined" : "contained"} 
            size="small" 
            onClick={() => setIsFollowing(!isFollowing)}
            sx={{ 
              borderRadius: 6, mt: 1, px: 2, textTransform: 'none', fontWeight: 'bold',
              bgcolor: isFollowing ? 'transparent' : '#2962ff',
              color: isFollowing ? 'text.secondary' : 'white',
              borderColor: isFollowing ? '#cfd8dc' : 'transparent'
            }}
            startIcon={isFollowing ? <Check sx={{ fontSize: 16 }} /> : null}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        }
        title={<Box display="flex" alignItems="center" gap={0.5}><Typography fontWeight="bold" sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>{username}</Typography><Typography variant="body2" color="text.secondary">{handle}</Typography></Box>}
        subheader={<Typography variant="caption" color="text.secondary">Just now</Typography>}
        sx={{ pb: 0 }}
      />
      
      <CardContent>
        {text && <Typography variant="body1" sx={{ mb: image ? 2 : 0, lineHeight: 1.6, color: '#1c1e21', whiteSpace: 'pre-wrap' }}>{text}</Typography>}
        {image && <Box component="img" src={image} sx={{ width: '100%', borderRadius: 3, objectFit: 'cover', maxHeight: 400, border: '1px solid #f0f0f0', cursor: 'pointer' }} alt="Post" />}
      </CardContent>
      
      <CardActions sx={{ px: 2, pb: 2, pt: 0, justifyContent: 'space-between', borderTop: '1px solid #f4f6f8', mt: 1 }}>
        <Box display="flex" gap={3}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <IconButton size="small" onClick={handleLike} sx={{ color: hasLiked ? '#ff1744' : 'action.active', transition: '0.2s transform', '&:active': { transform: 'scale(1.2)' } }}>
              {hasLiked ? <Favorite sx={{ fontSize: 22 }} /> : <FavoriteBorder sx={{ fontSize: 22, color: 'text.secondary' }} />}
            </IconButton>
            <Typography variant="body2" color="text.secondary" fontWeight="500">{likes.length}</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <IconButton size="small" onClick={() => setShowCommentBox(!showCommentBox)}>
              <ChatBubbleOutline sx={{ fontSize: 20, color: 'text.secondary' }} />
            </IconButton>
            <Typography variant="body2" color="text.secondary" fontWeight="500">{comments.length}</Typography>
          </Box>
          <IconButton size="small"><ShareOutlined sx={{ fontSize: 20, color: 'text.secondary' }} /></IconButton>
        </Box>
      </CardActions>

      <Collapse in={showCommentBox}>
        <Divider />
        <Box sx={{ p: 2, bgcolor: '#f9fafb' }}>
          {comments.map((c, i) => (
            <Typography key={i} variant="body2" sx={{ mb: 1 }}><strong>{c.username}:</strong> {c.text}</Typography>
          ))}
          <Box display="flex" mt={2} gap={1}>
            <TextField fullWidth size="small" placeholder="Add a comment..." value={commentText} onChange={(e) => setCommentText(e.target.value)} sx={{ bgcolor: 'white', borderRadius: 1 }} onKeyPress={(e) => e.key === 'Enter' && handleComment()} />
            <Button variant="contained" onClick={handleComment} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}>Post</Button>
          </Box>
        </Box>
      </Collapse>
    </Card>
  );
}