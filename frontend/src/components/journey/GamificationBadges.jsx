import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  LinearProgress,
  Tooltip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  EmojiEvents as TrophyIcon,
  Recycling as RecyclingIcon,
  EnergySavingsLeaf as EcoIcon,
  Star as StarIcon,
  LocalFireDepartment as FireIcon,
  Diamond as DiamondIcon,
  WorkspacePremium as PremiumIcon,
  Park as NatureIcon,
  Bolt as BoltIcon,
} from '@mui/icons-material';

// Badge definitions
const BADGES = [
  {
    id: 'first_listing',
    name: 'First Step',
    description: 'Listed your first waste item',
    icon: StarIcon,
    color: '#2196F3',
    xpRequired: 25,
    tier: 'bronze',
  },
  {
    id: 'recycling_rookie',
    name: 'Recycling Rookie',
    description: 'Completed 5 waste journeys',
    icon: RecyclingIcon,
    color: '#4CAF50',
    xpRequired: 250,
    tier: 'bronze',
  },
  {
    id: 'plastic_hero',
    name: 'Plastic Hero',
    description: 'Recycled 10kg of plastic waste',
    icon: EcoIcon,
    color: '#00BCD4',
    xpRequired: 500,
    tier: 'silver',
  },
  {
    id: 'eco_warrior',
    name: 'Eco Warrior',
    description: 'Saved 50kg of CO₂ emissions',
    icon: NatureIcon,
    color: '#8BC34A',
    xpRequired: 1000,
    tier: 'silver',
  },
  {
    id: 'circular_champion',
    name: 'Circular Champion',
    description: 'Completed 25 full circular journeys',
    icon: TrophyIcon,
    color: '#FFD700',
    xpRequired: 2500,
    tier: 'gold',
  },
  {
    id: 'streak_master',
    name: 'Streak Master',
    description: 'Maintained a 30-day recycling streak',
    icon: FireIcon,
    color: '#FF5722',
    xpRequired: 3000,
    tier: 'gold',
  },
  {
    id: 'sustainability_sage',
    name: 'Sustainability Sage',
    description: 'Reached Level 10 in eco-impact',
    icon: DiamondIcon,
    color: '#9C27B0',
    xpRequired: 5000,
    tier: 'platinum',
  },
  {
    id: 'earth_guardian',
    name: 'Earth Guardian',
    description: 'Top 1% of eco-contributors',
    icon: PremiumIcon,
    color: '#E91E63',
    xpRequired: 10000,
    tier: 'platinum',
  },
];

const TIER_COLORS = {
  bronze: { bg: '#CD7F32', glow: 'rgba(205, 127, 50, 0.3)' },
  silver: { bg: '#C0C0C0', glow: 'rgba(192, 192, 192, 0.3)' },
  gold: { bg: '#FFD700', glow: 'rgba(255, 215, 0, 0.3)' },
  platinum: { bg: '#E5E4E2', glow: 'rgba(229, 228, 226, 0.3)' },
};

// Single Badge Component
const BadgeCard = ({ badge, isUnlocked, progress, onClick }) => {
  const theme = useTheme();
  const IconComponent = badge.icon;
  const tierColor = TIER_COLORS[badge.tier];
  
  return (
    <motion.div
      whileHover={{ scale: isUnlocked ? 1.05 : 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(badge)}
      style={{ cursor: 'pointer' }}
    >
      <Card
        sx={{
          position: 'relative',
          borderRadius: 3,
          bgcolor: isUnlocked 
            ? alpha(badge.color, 0.1)
            : alpha(theme.palette.grey[800], 0.5),
          border: `2px solid ${isUnlocked ? badge.color : alpha(theme.palette.grey[600], 0.3)}`,
          overflow: 'visible',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: isUnlocked 
              ? `0 8px 24px ${alpha(badge.color, 0.3)}`
              : 'none',
          },
        }}
      >
        {/* Tier indicator */}
        <Box
          sx={{
            position: 'absolute',
            top: -8,
            right: -8,
            width: 24,
            height: 24,
            borderRadius: '50%',
            bgcolor: tierColor.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 2px 8px ${tierColor.glow}`,
          }}
        >
          <StarIcon sx={{ fontSize: 14, color: 'black' }} />
        </Box>
        
        <CardContent sx={{ textAlign: 'center', p: 2 }}>
          {/* Badge Icon */}
          <motion.div
            animate={isUnlocked ? { 
              rotate: [0, 5, -5, 0],
            } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Avatar
              sx={{
                width: 56,
                height: 56,
                mx: 'auto',
                mb: 1.5,
                bgcolor: isUnlocked ? badge.color : alpha(theme.palette.grey[600], 0.3),
                boxShadow: isUnlocked 
                  ? `0 4px 16px ${alpha(badge.color, 0.4)}`
                  : 'none',
              }}
            >
              <IconComponent 
                sx={{ 
                  fontSize: 28,
                  color: isUnlocked ? 'white' : alpha(theme.palette.common.white, 0.3),
                }} 
              />
            </Avatar>
          </motion.div>
          
          {/* Badge Name */}
          <Typography 
            variant="subtitle2" 
            fontWeight={700}
            sx={{ 
              color: isUnlocked ? 'text.primary' : 'text.secondary',
              mb: 0.5,
            }}
          >
            {badge.name}
          </Typography>
          
          {/* Progress or Unlocked status */}
          {isUnlocked ? (
            <Chip
              label="Unlocked"
              size="small"
              sx={{
                bgcolor: alpha(badge.color, 0.2),
                color: badge.color,
                fontWeight: 600,
                fontSize: '0.65rem',
              }}
            />
          ) : (
            <Box sx={{ mt: 1 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.grey[700], 0.3),
                  '& .MuiLinearProgress-bar': {
                    bgcolor: badge.color,
                    borderRadius: 2,
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                {Math.round(progress)}%
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Level Progress Component
const LevelProgress = ({ xp, level }) => {
  const theme = useTheme();
  const xpForNextLevel = level * 500;
  const xpInCurrentLevel = xp - ((level - 1) * 500);
  const progress = (xpInCurrentLevel / 500) * 100;
  
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 4,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.dark, 0.3)}, ${alpha(theme.palette.success.dark, 0.3)})`,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
        mb: 3,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: theme.palette.primary.main,
                boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
              }}
            >
              <BoltIcon sx={{ fontSize: 32 }} />
            </Avatar>
          </motion.div>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Level {level}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Eco Contributor
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="h4" fontWeight={700} color="primary">
            {xp.toLocaleString()}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Total XP
          </Typography>
        </Box>
      </Box>
      
      {/* XP Progress bar */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="caption" color="text.secondary">
            Progress to Level {level + 1}
          </Typography>
          <Typography variant="caption" color="primary">
            {xpInCurrentLevel} / 500 XP
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 10,
            borderRadius: 5,
            bgcolor: alpha(theme.palette.grey[700], 0.3),
            '& .MuiLinearProgress-bar': {
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.success.main})`,
              borderRadius: 5,
            },
          }}
        />
      </Box>
    </Box>
  );
};

// Main Component
const GamificationBadges = ({ 
  userXp = 750,
  unlockedBadges = ['first_listing', 'recycling_rookie', 'plastic_hero'],
  onBadgeClick,
}) => {
  const theme = useTheme();
  const level = Math.floor(userXp / 500) + 1;
  
  const getBadgeProgress = (badge) => {
    if (unlockedBadges.includes(badge.id)) return 100;
    return Math.min((userXp / badge.xpRequired) * 100, 100);
  };
  
  return (
    <Box>
      {/* Level Progress */}
      <LevelProgress xp={userXp} level={level} />
      
      {/* Badge Stats */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Box
          sx={{
            flex: 1,
            p: 2,
            borderRadius: 3,
            bgcolor: alpha(theme.palette.success.main, 0.1),
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" fontWeight={700} color="success.main">
            {unlockedBadges.length}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Badges Earned
          </Typography>
        </Box>
        <Box
          sx={{
            flex: 1,
            p: 2,
            borderRadius: 3,
            bgcolor: alpha(theme.palette.warning.main, 0.1),
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" fontWeight={700} color="warning.main">
            {BADGES.length - unlockedBadges.length}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Badges Left
          </Typography>
        </Box>
      </Box>
      
      {/* Badge Grid */}
      <Typography variant="h6" fontWeight={600} gutterBottom>
        Your Achievements
      </Typography>
      <Grid container spacing={2}>
        {BADGES.map((badge) => (
          <Grid item xs={6} sm={4} md={3} key={badge.id}>
            <BadgeCard
              badge={badge}
              isUnlocked={unlockedBadges.includes(badge.id)}
              progress={getBadgeProgress(badge)}
              onClick={onBadgeClick}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default GamificationBadges;
