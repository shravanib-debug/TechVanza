import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Tabs,
  Tab,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  IconButton,
  Divider,
  useTheme,
  alpha,
  Paper,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Refresh as RefreshIcon,
  EmojiEvents as TrophyIcon,
  Timeline as TimelineIcon,
  EnergySavingsLeaf as EcoIcon,
  ArrowForward as ArrowIcon,
  Celebration as CelebrationIcon,
  CheckCircle as CheckIcon,
  Schedule as ScheduleIcon,
  Info as InfoIcon,
  LocalShipping as ShippingIcon,
} from '@mui/icons-material';
import { CircularJourneyTimeline, JourneyStageModal, GamificationBadges } from '../components/journey';

// Sample waste journeys data
const SAMPLE_JOURNEYS = [
  {
    id: 1,
    title: 'Plastic Bottles Collection',
    category: 'Plastic',
    quantity: '5 kg',
    currentStage: 'recycled',
    completedStages: ['listed', 'collected', 'processed', 'recycled'],
    co2Saved: 12.5,
    xpEarned: 250,
    isComplete: true,
    stages: {
      listed: { completedAt: '2024-01-20T10:00:00Z', handler: 'Self' },
      collected: { completedAt: '2024-01-21T14:30:00Z', handler: 'GreenPickup Co.' },
      processed: { completedAt: '2024-01-23T09:15:00Z', handler: 'EcoProcess Ltd.' },
      recycled: { completedAt: '2024-01-25T16:45:00Z', handler: 'ReNew Materials' },
    },
  },
  {
    id: 2,
    title: 'E-Waste Electronics',
    category: 'E-Waste',
    quantity: '3 kg',
    currentStage: 'processed',
    completedStages: ['listed', 'collected'],
    co2Saved: 8.2,
    xpEarned: 125,
    isComplete: false,
    stages: {
      listed: { completedAt: '2024-01-26T11:00:00Z', handler: 'Self' },
      collected: { completedAt: '2024-01-27T15:00:00Z', handler: 'TechRecycle Inc.' },
      processed: { completedAt: null, handler: 'Processing...' },
    },
  },
  {
    id: 3,
    title: 'Paper & Cardboard',
    category: 'Paper',
    quantity: '10 kg',
    currentStage: 'collected',
    completedStages: ['listed'],
    co2Saved: 3.1,
    xpEarned: 50,
    isComplete: false,
    stages: {
      listed: { completedAt: '2024-01-28T09:30:00Z', handler: 'Self' },
      collected: { completedAt: null, handler: 'PaperPro Recyclers' },
    },
  },
];

// Demo controller for animations
const DemoController = ({ onSimulate, onReset, isPlaying, currentStep }) => {
  const theme = useTheme();
  
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: alpha(theme.palette.primary.main, 0.1),
        border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
        mb: 3,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="subtitle2" fontWeight={600}>
            🎬 Demo Controller
          </Typography>
          <Chip 
            label={`Step ${currentStep + 1}/4`}
            size="small"
            color="primary"
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title={isPlaying ? 'Pause Demo' : 'Play Demo'}>
            <IconButton 
              onClick={onSimulate}
              sx={{ 
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
              }}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Reset Demo">
            <IconButton onClick={onReset}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      
      {/* Progress steps */}
      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
        {['Listed', 'Collected', 'Processed', 'Recycled'].map((step, i) => (
          <Box
            key={step}
            sx={{
              flex: 1,
              p: 1,
              borderRadius: 2,
              bgcolor: i <= currentStep 
                ? alpha(theme.palette.success.main, 0.2)
                : alpha(theme.palette.grey[800], 0.3),
              textAlign: 'center',
              transition: 'all 0.3s ease',
            }}
          >
            <Typography 
              variant="caption" 
              fontWeight={i === currentStep ? 700 : 400}
              color={i <= currentStep ? 'success.main' : 'text.secondary'}
            >
              {step}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

// Stats Overview Component
const StatsOverview = ({ totalCo2, totalXp, journeysComplete, streak }) => {
  const theme = useTheme();
  
  const stats = [
    { 
      label: 'CO₂ Saved', 
      value: `${totalCo2} kg`, 
      icon: '🍃',
      color: theme.palette.success.main,
    },
    { 
      label: 'Total XP', 
      value: totalXp.toLocaleString(), 
      icon: '⚡',
      color: theme.palette.warning.main,
    },
    { 
      label: 'Journeys', 
      value: journeysComplete, 
      icon: '♻️',
      color: theme.palette.info.main,
    },
    { 
      label: 'Day Streak', 
      value: streak, 
      icon: '🔥',
      color: theme.palette.error.main,
    },
  ];
  
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {stats.map((stat, index) => (
        <Grid item xs={6} sm={3} key={stat.label}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              sx={{
                borderRadius: 3,
                bgcolor: alpha(stat.color, 0.1),
                border: `1px solid ${alpha(stat.color, 0.3)}`,
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h5" sx={{ mb: 0.5 }}>
                  {stat.icon}
                </Typography>
                <Typography 
                  variant="h5" 
                  fontWeight={700}
                  sx={{ color: stat.color }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
};

// Journey List Item
const JourneyListItem = ({ journey, onSelect, isSelected }) => {
  const theme = useTheme();
  const progress = (journey.completedStages.length / 4) * 100;
  
  return (
    <motion.div
      whileHover={{ x: 4 }}
      onClick={() => onSelect(journey)}
    >
      <ListItem
        sx={{
          borderRadius: 2,
          mb: 1,
          cursor: 'pointer',
          bgcolor: isSelected 
            ? alpha(theme.palette.primary.main, 0.15)
            : alpha(theme.palette.background.paper, 0.5),
          border: `1px solid ${isSelected 
            ? theme.palette.primary.main 
            : alpha(theme.palette.divider, 0.2)}`,
          transition: 'all 0.2s ease',
          '&:hover': {
            bgcolor: alpha(theme.palette.primary.main, 0.1),
          },
        }}
      >
        <ListItemAvatar>
          <Badge
            badgeContent={journey.isComplete ? <CheckIcon sx={{ fontSize: 12 }} /> : null}
            color="success"
            overlap="circular"
          >
            <Avatar
              sx={{
                bgcolor: journey.isComplete 
                  ? theme.palette.success.main
                  : theme.palette.primary.main,
              }}
            >
              {journey.isComplete ? '✓' : `${Math.round(progress)}%`}
            </Avatar>
          </Badge>
        </ListItemAvatar>
        <ListItemText
          primary={
            <Typography variant="subtitle2" fontWeight={600}>
              {journey.title}
            </Typography>
          }
          secondary={
            <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
              <Chip 
                label={journey.category} 
                size="small" 
                sx={{ 
                  height: 20, 
                  fontSize: '0.65rem',
                  bgcolor: alpha(theme.palette.info.main, 0.1),
                  color: theme.palette.info.main,
                }} 
              />
              <Chip 
                label={journey.quantity} 
                size="small" 
                sx={{ 
                  height: 20, 
                  fontSize: '0.65rem',
                }} 
              />
            </Box>
          }
        />
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="caption" color="success.main" fontWeight={600}>
            +{journey.xpEarned} XP
          </Typography>
          <Typography variant="caption" display="block" color="text.secondary">
            🍃 {journey.co2Saved} kg
          </Typography>
        </Box>
      </ListItem>
    </motion.div>
  );
};

// Main Page Component
const WasteJourney = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [selectedJourney, setSelectedJourney] = useState(SAMPLE_JOURNEYS[0]);
  const [stageModalOpen, setStageModalOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Demo state
  const [demoStep, setDemoStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [demoJourney, setDemoJourney] = useState({
    currentStage: null,
    completedStages: [],
    co2Saved: 0,
    xpEarned: 0,
    stages: {},
  });
  
  // Demo simulation
  useEffect(() => {
    if (!isPlaying) return;
    
    const stages = ['listed', 'collected', 'processed', 'recycled'];
    
    if (demoStep < stages.length - 1) {
      const timer = setTimeout(() => {
        const newStep = demoStep + 1;
        const currentStage = stages[newStep];
        const completedStages = stages.slice(0, newStep);
        
        setDemoStep(newStep);
        setDemoJourney({
          currentStage,
          completedStages,
          co2Saved: (newStep + 1) * 3.1,
          xpEarned: (newStep + 1) * 62.5,
          stages: {
            ...demoJourney.stages,
            [currentStage]: {
              completedAt: null,
              handler: ['Self', 'GreenPickup Co.', 'EcoProcess Ltd.', 'ReNew Materials'][newStep],
            },
            ...(newStep > 0 && {
              [stages[newStep - 1]]: {
                completedAt: new Date().toISOString(),
                handler: ['Self', 'GreenPickup Co.', 'EcoProcess Ltd.', 'ReNew Materials'][newStep - 1],
              },
            }),
          },
        });
        
        // Show confetti on final step
        if (newStep === 3) {
          setShowConfetti(true);
          setIsPlaying(false);
          setTimeout(() => setShowConfetti(false), 3000);
        }
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [isPlaying, demoStep]);
  
  const handleSimulate = () => {
    if (demoStep === 3) {
      // Reset if complete
      handleReset();
    }
    setIsPlaying(!isPlaying);
  };
  
  const handleReset = () => {
    setDemoStep(-1);
    setIsPlaying(false);
    setShowConfetti(false);
    setDemoJourney({
      currentStage: null,
      completedStages: [],
      co2Saved: 0,
      xpEarned: 0,
      stages: {},
    });
  };
  
  const handleStageClick = (stage) => {
    setSelectedStage(stage);
    setStageModalOpen(true);
  };
  
  // Calculate totals
  const totalCo2 = SAMPLE_JOURNEYS.reduce((sum, j) => sum + j.co2Saved, 0);
  const totalXp = SAMPLE_JOURNEYS.reduce((sum, j) => sum + j.xpEarned, 0);
  const journeysComplete = SAMPLE_JOURNEYS.filter(j => j.isComplete).length;
  
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography 
              variant="h3" 
              fontWeight={800}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.success.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              ♻️ Circular Waste Journey
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track your waste's transformation through the circular economy
            </Typography>
          </Box>
        </motion.div>
        
        {/* Stats Overview */}
        <StatsOverview
          totalCo2={totalCo2.toFixed(1)}
          totalXp={totalXp}
          journeysComplete={journeysComplete}
          streak={7}
        />
        
        {/* Tabs */}
        <Paper 
          elevation={0}
          sx={{ 
            borderRadius: 3, 
            mb: 3,
            bgcolor: alpha(theme.palette.background.paper, 0.5),
          }}
        >
          <Tabs 
            value={activeTab} 
            onChange={(_, v) => setActiveTab(v)}
            centered
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                minHeight: 56,
              },
            }}
          >
            <Tab 
              icon={<TimelineIcon />} 
              label="Journey Tracker" 
              iconPosition="start"
            />
            <Tab 
              icon={<TrophyIcon />} 
              label="Achievements" 
              iconPosition="start"
            />
            <Tab 
              icon={<PlayIcon />} 
              label="Live Demo" 
              iconPosition="start"
            />
          </Tabs>
        </Paper>
        
        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div
              key="tracker"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Grid container spacing={3}>
                {/* Journey List */}
                <Grid item xs={12} md={4}>
                  <Card sx={{ borderRadius: 3, p: 2 }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      My Waste Journeys
                    </Typography>
                    <List sx={{ p: 0 }}>
                      {SAMPLE_JOURNEYS.map((journey) => (
                        <JourneyListItem
                          key={journey.id}
                          journey={journey}
                          onSelect={setSelectedJourney}
                          isSelected={selectedJourney?.id === journey.id}
                        />
                      ))}
                    </List>
                  </Card>
                </Grid>
                
                {/* Journey Timeline */}
                <Grid item xs={12} md={8}>
                  <Card sx={{ borderRadius: 3, p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" fontWeight={600}>
                          {selectedJourney?.title}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                          <Chip 
                            label={selectedJourney?.category} 
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                          <Chip 
                            label={selectedJourney?.quantity} 
                            size="small"
                          />
                          {selectedJourney?.isComplete && (
                            <Chip 
                              icon={<CheckIcon />}
                              label="Complete!" 
                              size="small"
                              color="success"
                            />
                          )}
                        </Box>
                      </Box>
                      <Tooltip title="View journey details">
                        <IconButton>
                          <InfoIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    
                    <Divider sx={{ my: 2 }} />
                    
                    {/* Circular Timeline */}
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <CircularJourneyTimeline
                        journey={selectedJourney}
                        onStageClick={handleStageClick}
                      />
                    </Box>
                  </Card>
                </Grid>
              </Grid>
            </motion.div>
          )}
          
          {activeTab === 1 && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card sx={{ borderRadius: 3, p: 3 }}>
                <GamificationBadges
                  userXp={totalXp}
                  unlockedBadges={['first_listing', 'recycling_rookie']}
                  onBadgeClick={(badge) => console.log('Badge clicked:', badge)}
                />
              </Card>
            </motion.div>
          )}
          
          {activeTab === 2 && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Demo Controller */}
              <DemoController
                onSimulate={handleSimulate}
                onReset={handleReset}
                isPlaying={isPlaying}
                currentStep={demoStep}
              />
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card sx={{ borderRadius: 3, p: 3 }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      🎯 Live Journey Simulation
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Watch the circular journey unfold in real-time!
                    </Typography>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <CircularJourneyTimeline
                        journey={demoJourney}
                        onStageClick={handleStageClick}
                        showConfetti={showConfetti}
                      />
                    </Box>
                  </Card>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Card sx={{ borderRadius: 3, p: 3, height: '100%' }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      📋 How It Works
                    </Typography>
                    
                    <List>
                      {[
                        {
                          icon: '📸',
                          title: 'Listed',
                          desc: 'Waste generator lists waste on marketplace',
                          xp: '+25 XP',
                        },
                        {
                          icon: '📦',
                          title: 'Collected',
                          desc: 'Recycler picks up the waste material',
                          xp: '+50 XP',
                        },
                        {
                          icon: '🏭',
                          title: 'Processed',
                          desc: 'Waste is transformed into raw materials',
                          xp: '+75 XP',
                        },
                        {
                          icon: '♻️',
                          title: 'Recycled',
                          desc: 'Materials re-enter the circular economy',
                          xp: '+100 XP',
                        },
                      ].map((step, i) => (
                        <ListItem 
                          key={step.title}
                          sx={{
                            borderRadius: 2,
                            mb: 1,
                            bgcolor: i <= demoStep 
                              ? alpha(theme.palette.success.main, 0.1)
                              : 'transparent',
                            transition: 'all 0.3s ease',
                          }}
                        >
                          <ListItemAvatar>
                            <Avatar
                              sx={{
                                bgcolor: i <= demoStep 
                                  ? theme.palette.success.main
                                  : alpha(theme.palette.grey[600], 0.3),
                              }}
                            >
                              {i < demoStep ? '✓' : step.icon}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography variant="subtitle2" fontWeight={600}>
                                {step.title}
                              </Typography>
                            }
                            secondary={step.desc}
                          />
                          <Chip 
                            label={step.xp} 
                            size="small"
                            sx={{
                              bgcolor: alpha(theme.palette.warning.main, 0.1),
                              color: theme.palette.warning.main,
                              fontWeight: 600,
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                    
                    {showConfetti && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <Box
                          sx={{
                            mt: 2,
                            p: 2,
                            borderRadius: 3,
                            bgcolor: alpha(theme.palette.success.main, 0.1),
                            textAlign: 'center',
                          }}
                        >
                          <CelebrationIcon sx={{ fontSize: 40, color: 'success.main' }} />
                          <Typography variant="h6" color="success.main" fontWeight={700}>
                            Journey Complete! 🎉
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            You've saved 12.4 kg CO₂ and earned 250 XP!
                          </Typography>
                        </Box>
                      </motion.div>
                    )}
                  </Card>
                </Grid>
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Stage Detail Modal */}
        <JourneyStageModal
          open={stageModalOpen}
          onClose={() => setStageModalOpen(false)}
          stage={selectedStage}
        />
      </Container>
    </Box>
  );
};

export default WasteJourney;
