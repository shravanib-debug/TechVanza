import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Chip,
  IconButton,
  Avatar,
  LinearProgress,
  useTheme,
  alpha,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  CameraAlt as ListedIcon,
  LocalShipping as CollectedIcon,
  Factory as ProcessedIcon,
  Autorenew as RecycledIcon,
  CheckCircle as CheckIcon,
  Schedule as TimeIcon,
  Person as PersonIcon,
  EmojiEvents as TrophyIcon,
} from '@mui/icons-material';

const STAGE_CONFIG = {
  listed: {
    icon: ListedIcon,
    color: '#2196F3',
    title: 'Waste Listed',
    description: 'Your waste has been listed on the marketplace',
    xp: 25,
    badge: null,
  },
  collected: {
    icon: CollectedIcon,
    color: '#9C27B0',
    title: 'Waste Collected',
    description: 'A recycler has collected your waste',
    xp: 50,
    badge: 'First Collection',
  },
  processed: {
    icon: ProcessedIcon,
    color: '#FF9800',
    title: 'Being Processed',
    description: 'Your waste is being transformed into reusable materials',
    xp: 75,
    badge: 'Eco Contributor',
  },
  recycled: {
    icon: RecycledIcon,
    color: '#4CAF50',
    title: 'Fully Recycled',
    description: 'Your waste has completed the circular journey!',
    xp: 100,
    badge: 'Circular Champion',
  },
};

const JourneyStageModal = ({ open, onClose, stage }) => {
  const theme = useTheme();
  
  if (!stage) return null;
  
  const config = STAGE_CONFIG[stage.id] || STAGE_CONFIG.listed;
  const IconComponent = config.icon;
  const isCompleted = stage.status === 'completed';
  const isActive = stage.status === 'active';
  
  const formatDate = (dateString) => {
    if (!dateString) return 'In progress...';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  const getTimeTaken = () => {
    if (!stage.details?.completedAt) return null;
    const completed = new Date(stage.details.completedAt);
    const now = new Date();
    const hours = Math.floor((now - completed) / (1000 * 60 * 60));
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };
  
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)}, ${alpha(theme.palette.background.default, 0.98)})`,
          backdropFilter: 'blur(20px)',
          border: `1px solid ${alpha(config.color, 0.3)}`,
          overflow: 'visible',
        },
      }}
    >
      {/* Floating icon */}
      <Box
        sx={{
          position: 'absolute',
          top: -30,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <Avatar
            sx={{
              width: 60,
              height: 60,
              bgcolor: config.color,
              boxShadow: `0 8px 24px ${alpha(config.color, 0.4)}`,
            }}
          >
            {isCompleted ? (
              <CheckIcon sx={{ fontSize: 30, color: 'white' }} />
            ) : (
              <IconComponent sx={{ fontSize: 30, color: 'white' }} />
            )}
          </Avatar>
        </motion.div>
      </Box>
      
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          color: 'text.secondary',
        }}
      >
        <CloseIcon />
      </IconButton>
      
      <DialogContent sx={{ pt: 5, pb: 3, textAlign: 'center' }}>
        {/* Status chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Chip
            label={isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Pending'}
            size="small"
            sx={{
              mb: 2,
              bgcolor: alpha(
                isCompleted ? theme.palette.success.main : 
                isActive ? theme.palette.warning.main : 
                theme.palette.grey[500],
                0.2
              ),
              color: isCompleted ? 'success.main' : isActive ? 'warning.main' : 'grey.500',
              fontWeight: 600,
            }}
          />
        </motion.div>
        
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {config.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {config.description}
          </Typography>
        </motion.div>
        
        <Divider sx={{ my: 2 }} />
        
        {/* Details */}
        <Box sx={{ textAlign: 'left' }}>
          {/* Handler info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ width: 36, height: 36, mr: 2, bgcolor: alpha(config.color, 0.2) }}>
                <PersonIcon sx={{ color: config.color, fontSize: 20 }} />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Handled by
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {stage.details?.handler || 'Pending assignment'}
                </Typography>
              </Box>
            </Box>
          </motion.div>
          
          {/* Time info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ width: 36, height: 36, mr: 2, bgcolor: alpha(theme.palette.info.main, 0.2) }}>
                <TimeIcon sx={{ color: theme.palette.info.main, fontSize: 20 }} />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  {isCompleted ? 'Completed' : 'Started'}
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {formatDate(stage.details?.completedAt)}
                </Typography>
                {getTimeTaken() && (
                  <Typography variant="caption" color="text.secondary">
                    ({getTimeTaken()})
                  </Typography>
                )}
              </Box>
            </Box>
          </motion.div>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        {/* XP and Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
              p: 2,
              borderRadius: 3,
              bgcolor: alpha(config.color, 0.1),
            }}
          >
            {/* XP */}
            <Box sx={{ textAlign: 'center' }}>
              <Typography 
                variant="h4" 
                fontWeight={700}
                sx={{ 
                  color: config.color,
                  textShadow: `0 0 20px ${alpha(config.color, 0.3)}`,
                }}
              >
                +{config.xp}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                XP Earned
              </Typography>
            </Box>
            
            {/* Divider */}
            <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
            
            {/* Badge */}
            <Box sx={{ textAlign: 'center' }}>
              {config.badge ? (
                <>
                  <TrophyIcon sx={{ fontSize: 32, color: '#FFD700' }} />
                  <Typography variant="caption" display="block" fontWeight={600}>
                    {config.badge}
                  </Typography>
                </>
              ) : (
                <>
                  <TrophyIcon sx={{ fontSize: 32, color: alpha('#FFD700', 0.3) }} />
                  <Typography variant="caption" color="text.secondary">
                    No badge yet
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        </motion.div>
        
        {/* Progress indicator for active stage */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Box sx={{ mt: 3 }}>
              <Typography variant="caption" color="text.secondary" gutterBottom>
                Stage Progress
              </Typography>
              <LinearProgress
                variant="indeterminate"
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: alpha(config.color, 0.1),
                  '& .MuiLinearProgress-bar': {
                    bgcolor: config.color,
                    borderRadius: 3,
                  },
                }}
              />
            </Box>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default JourneyStageModal;
