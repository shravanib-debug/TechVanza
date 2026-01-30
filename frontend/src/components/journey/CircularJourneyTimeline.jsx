import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Typography,
  Tooltip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  CameraAlt as ListedIcon,
  LocalShipping as CollectedIcon,
  Factory as ProcessedIcon,
  Autorenew as RecycledIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';

// Stage configuration
const STAGES = [
  { id: 'listed', label: 'Listed', icon: ListedIcon, xp: 25, angle: -90 },
  { id: 'collected', label: 'Collected', icon: CollectedIcon, xp: 50, angle: 0 },
  { id: 'processed', label: 'Processed', icon: ProcessedIcon, xp: 75, angle: 90 },
  { id: 'recycled', label: 'Recycled', icon: RecycledIcon, xp: 100, angle: 180 },
];

// SVG Arc path generator
const describeArc = (cx, cy, radius, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
};

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
};

// Individual Arc Segment Component
const ArcSegment = ({ 
  stage, 
  index, 
  status, 
  onStageClick, 
  isHovered,
  onHover,
  totalStages 
}) => {
  const theme = useTheme();
  const cx = 150;
  const cy = 150;
  const radius = 110;
  const gap = 8;
  const segmentAngle = (360 - gap * totalStages) / totalStages;
  const startAngle = index * (segmentAngle + gap);
  const endAngle = startAngle + segmentAngle;
  
  const path = describeArc(cx, cy, radius, startAngle, endAngle);
  const pathLength = 180; // Approximate arc length
  
  // Colors based on status
  const getColors = () => {
    switch (status) {
      case 'completed':
        return {
          stroke: theme.palette.success.main,
          glow: theme.palette.success.light,
          opacity: 1,
        };
      case 'active':
        return {
          stroke: `url(#activeGradient-${index})`,
          glow: theme.palette.primary.light,
          opacity: 1,
        };
      case 'locked':
      default:
        return {
          stroke: alpha(theme.palette.grey[500], 0.3),
          glow: 'transparent',
          opacity: 0.5,
        };
    }
  };
  
  const colors = getColors();
  
  // Icon position
  const iconAngle = (startAngle + endAngle) / 2;
  const iconPos = polarToCartesian(cx, cy, radius, iconAngle);
  const IconComponent = stage.icon;
  
  return (
    <g 
      onClick={() => status !== 'locked' && onStageClick(stage)}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: status !== 'locked' ? 'pointer' : 'default' }}
    >
      {/* Glow effect for completed/active */}
      {status !== 'locked' && (
        <motion.path
          d={path}
          fill="none"
          stroke={colors.glow}
          strokeWidth={20}
          strokeLinecap="round"
          opacity={0.3}
          filter="url(#glow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.5 : 0.3 }}
        />
      )}
      
      {/* Background track */}
      <path
        d={path}
        fill="none"
        stroke={alpha(theme.palette.grey[800], 0.3)}
        strokeWidth={12}
        strokeLinecap="round"
      />
      
      {/* Active/Completed arc */}
      <motion.path
        d={path}
        fill="none"
        stroke={colors.stroke}
        strokeWidth={12}
        strokeLinecap="round"
        initial={{ 
          strokeDasharray: pathLength,
          strokeDashoffset: status === 'locked' ? pathLength : pathLength,
        }}
        animate={{ 
          strokeDashoffset: status === 'locked' ? pathLength : 0,
          opacity: colors.opacity,
        }}
        transition={{ 
          duration: status === 'active' ? 1.5 : 0.8,
          ease: 'easeOut',
        }}
      />
      
      {/* Pulsing animation for locked */}
      {status === 'locked' && (
        <motion.path
          d={path}
          fill="none"
          stroke={alpha(theme.palette.grey[500], 0.2)}
          strokeWidth={12}
          strokeLinecap="round"
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}
      
      {/* Stage Icon */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ 
          scale: status === 'locked' ? 0.8 : 1,
          rotate: status === 'active' ? [0, 5, -5, 0] : 0,
        }}
        transition={{ 
          scale: { duration: 0.5, delay: index * 0.1 },
          rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.2 }}
      >
        <circle
          cx={iconPos.x}
          cy={iconPos.y}
          r={22}
          fill={status === 'locked' 
            ? alpha(theme.palette.grey[800], 0.8)
            : status === 'completed'
              ? theme.palette.success.main
              : theme.palette.primary.main
          }
          stroke={status === 'completed' ? theme.palette.success.light : theme.palette.primary.light}
          strokeWidth={2}
        />
        <foreignObject
          x={iconPos.x - 12}
          y={iconPos.y - 12}
          width={24}
          height={24}
        >
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
          }}>
            {status === 'completed' ? (
              <CheckIcon sx={{ fontSize: 18, color: 'white' }} />
            ) : (
              <IconComponent sx={{ 
                fontSize: 18, 
                color: status === 'locked' 
                  ? alpha(theme.palette.common.white, 0.5)
                  : 'white',
              }} />
            )}
          </Box>
        </foreignObject>
      </motion.g>
      
      {/* Sparkle effect on completion */}
      {status === 'completed' && (
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {[0, 45, 90, 135].map((angle) => {
            const sparkPos = polarToCartesian(iconPos.x, iconPos.y, 35, angle);
            return (
              <circle
                key={angle}
                cx={sparkPos.x}
                cy={sparkPos.y}
                r={3}
                fill={theme.palette.success.light}
              />
            );
          })}
        </motion.g>
      )}
      
      {/* Stage label */}
      <motion.text
        x={iconPos.x}
        y={iconPos.y + 38}
        textAnchor="middle"
        fill={status === 'locked' 
          ? alpha(theme.palette.common.white, 0.4)
          : theme.palette.common.white
        }
        fontSize={10}
        fontWeight={600}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.2 }}
      >
        {stage.label}
      </motion.text>
    </g>
  );
};

// Center Content Component
const CenterContent = ({ co2Saved, xpEarned, totalXp, isComplete, currentStage }) => {
  const theme = useTheme();
  const progress = (xpEarned / totalXp) * 100;
  
  return (
    <motion.g>
      {/* Background circle */}
      <motion.circle
        cx={150}
        cy={150}
        r={65}
        fill={alpha(theme.palette.background.paper, 0.9)}
        stroke={isComplete ? theme.palette.success.main : theme.palette.primary.main}
        strokeWidth={3}
        initial={{ scale: 0 }}
        animate={{ 
          scale: 1,
          boxShadow: isComplete ? '0 0 30px rgba(76, 175, 80, 0.5)' : 'none',
        }}
        transition={{ duration: 0.6, type: 'spring' }}
      />
      
      {/* Leaf SVG */}
      <motion.g
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ 
          scale: isComplete ? 1.1 : 0.8 + (progress / 500),
          opacity: 1,
        }}
        transition={{ duration: 0.8 }}
      >
        <motion.path
          d="M150 115 Q165 130 165 145 Q165 160 150 175 Q135 160 135 145 Q135 130 150 115 Z"
          fill={isComplete 
            ? theme.palette.success.main 
            : alpha(theme.palette.success.main, 0.3 + (progress / 200))
          }
          animate={isComplete ? { 
            scale: [1, 1.05, 1],
          } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path
          d="M150 125 L150 170"
          stroke={theme.palette.success.dark}
          strokeWidth={1.5}
          fill="none"
        />
        <path
          d="M150 135 Q158 140 155 150 M150 145 Q142 150 145 158"
          stroke={theme.palette.success.dark}
          strokeWidth={1}
          fill="none"
        />
      </motion.g>
      
      {/* CO2 Saved */}
      <motion.text
        x={150}
        y={135}
        textAnchor="middle"
        fill={theme.palette.success.main}
        fontSize={11}
        fontWeight={700}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        🍃 {co2Saved} kg CO₂
      </motion.text>
      
      {/* XP Earned */}
      <motion.text
        x={150}
        y={170}
        textAnchor="middle"
        fill={theme.palette.primary.main}
        fontSize={11}
        fontWeight={700}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        🌱 {xpEarned} XP
      </motion.text>
    </motion.g>
  );
};

// Confetti Component for completion
const Confetti = ({ isActive }) => {
  const colors = ['#4CAF50', '#8BC34A', '#CDDC39', '#00BCD4', '#03A9F4'];
  const particles = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: 150 + (Math.random() - 0.5) * 200,
      y: 150 + (Math.random() - 0.5) * 200,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 4 + Math.random() * 6,
      delay: Math.random() * 0.5,
    })), [isActive]
  );
  
  if (!isActive) return null;
  
  return (
    <g>
      {particles.map((p) => (
        <motion.circle
          key={p.id}
          cx={150}
          cy={150}
          r={p.size}
          fill={p.color}
          initial={{ opacity: 1, x: 0, y: 0 }}
          animate={{ 
            opacity: [1, 1, 0],
            x: p.x - 150,
            y: p.y - 150,
          }}
          transition={{ 
            duration: 2,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </g>
  );
};

// Main Component
const CircularJourneyTimeline = ({ 
  journey = {
    currentStage: 'collected',
    completedStages: ['listed'],
    co2Saved: 2.5,
    xpEarned: 75,
    stages: {
      listed: { completedAt: '2024-01-28T10:00:00Z', handler: 'Self' },
      collected: { completedAt: null, handler: 'GreenPickup Co.' },
    }
  },
  onStageClick,
  showConfetti = false,
}) => {
  const theme = useTheme();
  const [hoveredStage, setHoveredStage] = useState(null);
  const [showCompletionEffect, setShowCompletionEffect] = useState(false);
  
  const totalXp = STAGES.reduce((sum, s) => sum + s.xp, 0);
  const completedStages = journey.completedStages || [];
  const currentStage = journey.currentStage;
  
  const getStageStatus = (stageId) => {
    if (completedStages.includes(stageId)) return 'completed';
    if (stageId === currentStage) return 'active';
    return 'locked';
  };
  
  const isComplete = completedStages.length === STAGES.length;
  
  useEffect(() => {
    if (isComplete) {
      setShowCompletionEffect(true);
      const timer = setTimeout(() => setShowCompletionEffect(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);
  
  const handleStageClick = (stage) => {
    if (onStageClick) {
      onStageClick({
        ...stage,
        status: getStageStatus(stage.id),
        details: journey.stages?.[stage.id],
      });
    }
  };
  
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        p: 2,
      }}
    >
      <motion.svg
        width={300}
        height={300}
        viewBox="0 0 300 300"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <defs>
          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          {/* Active gradients */}
          {STAGES.map((_, index) => (
            <linearGradient
              key={index}
              id={`activeGradient-${index}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={theme.palette.primary.main} />
              <stop offset="100%" stopColor={theme.palette.primary.light} />
            </linearGradient>
          ))}
        </defs>
        
        {/* Slow rotation container for liveliness */}
        <motion.g
          animate={{ rotate: [0, 2, -2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '150px 150px' }}
        >
          {/* Arc segments */}
          {STAGES.map((stage, index) => (
            <ArcSegment
              key={stage.id}
              stage={stage}
              index={index}
              status={getStageStatus(stage.id)}
              onStageClick={handleStageClick}
              isHovered={hoveredStage === index}
              onHover={setHoveredStage}
              totalStages={STAGES.length}
            />
          ))}
        </motion.g>
        
        {/* Center content */}
        <CenterContent
          co2Saved={journey.co2Saved}
          xpEarned={journey.xpEarned}
          totalXp={totalXp}
          isComplete={isComplete}
          currentStage={currentStage}
        />
        
        {/* Confetti on completion */}
        <Confetti isActive={showCompletionEffect || showConfetti} />
      </motion.svg>
      
      {/* Progress bar */}
      <Box sx={{ width: '100%', maxWidth: 280, mt: 2 }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          mb: 0.5,
        }}>
          <Typography variant="caption" color="text.secondary">
            Journey Progress
          </Typography>
          <Typography variant="caption" color="primary" fontWeight={600}>
            {Math.round((completedStages.length / STAGES.length) * 100)}%
          </Typography>
        </Box>
        <Box
          sx={{
            height: 8,
            borderRadius: 4,
            bgcolor: alpha(theme.palette.grey[700], 0.3),
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(completedStages.length / STAGES.length) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.success.main})`,
              borderRadius: 4,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default CircularJourneyTimeline;
