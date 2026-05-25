import { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import MapIcon from '@mui/icons-material/Map';
import theme from './theme';
import HomeScreen from './screens/HomeScreen';
import ReportScreen from './screens/ReportScreen';
import DashboardScreen from './screens/DashboardScreen';
import AIAssistantScreen from './screens/AIAssistantScreen';
import ShelterScreen from './screens/ShelterScreen';
import MapScreen from './screens/MapScreen';

type Screen = 'home' | 'report' | 'dashboard' | 'assistant' | 'shelter' | 'map';

const NAV_TABS: Screen[] = ['home', 'dashboard', 'assistant', 'shelter', 'map'];

function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const navValue = NAV_TABS.includes(screen) ? NAV_TABS.indexOf(screen) : false;

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeScreen onNavigate={(s) => setScreen(s as Screen)} />;
      case 'report':
        return <ReportScreen onNavigate={(s) => setScreen(s as Screen)} />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'assistant':
        return <AIAssistantScreen />;
      case 'shelter':
        return <ShelterScreen />;
      case 'map':
        return <MapScreen />;
      default:
        return <HomeScreen onNavigate={(s) => setScreen(s as Screen)} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* App shell — mobile-width centered with phone-like appearance */}
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#050508',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 430,
            minHeight: '100vh',
            position: 'relative',
            bgcolor: 'background.default',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 0 60px rgba(0,0,0,0.8)',
          }}
        >
          {/* Scrollable content area */}
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              pb: '72px',
              '&::-webkit-scrollbar': { width: 3 },
              '&::-webkit-scrollbar-track': { bgcolor: 'transparent' },
              '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 },
            }}
          >
            {renderScreen()}
          </Box>

          {/* Bottom Navigation */}
          <Paper
            sx={{
              position: 'fixed',
              bottom: 0,
              width: '100%',
              maxWidth: 430,
              zIndex: 1100,
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
            elevation={0}
          >
            <BottomNavigation
              showLabels
              value={navValue}
              onChange={(_, newValue: number) => {
                setScreen(NAV_TABS[newValue]);
              }}
              sx={{ height: 64 }}
            >
              <BottomNavigationAction label="Home" icon={<HomeIcon />} />
              <BottomNavigationAction label="Dashboard" icon={<DashboardIcon />} />
              <BottomNavigationAction label="AI Guide" icon={<SmartToyIcon />} />
              <BottomNavigationAction label="Shelters" icon={<HomeWorkIcon />} />
              <BottomNavigationAction label="Map" icon={<MapIcon />} />
            </BottomNavigation>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
