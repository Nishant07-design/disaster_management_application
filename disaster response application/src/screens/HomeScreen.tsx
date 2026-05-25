import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import MapIcon from '@mui/icons-material/Map';
import HomeIcon from '@mui/icons-material/Home';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PeopleIcon from '@mui/icons-material/People';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import CloseIcon from '@mui/icons-material/Close';
import { keyframes } from '@mui/material/styles';

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const slideIn = keyframes`
  from { transform: translateY(-10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

interface ActiveIncident {
  id: number;
  type: string;
  location: string;
  severity: 'Critical' | 'High' | 'Medium';
  time: string;
  icon: string;
}

const activeIncidents: ActiveIncident[] = [
  { id: 1, type: 'Monsoon Flood', location: 'Mumbai, Maharashtra', severity: 'Critical', time: '12 min ago', icon: '🌊' },
  { id: 2, type: 'Cyclone', location: 'Chennai, Tamil Nadu', severity: 'High', time: '28 min ago', icon: '🌪️' },
  { id: 3, type: 'Earthquake', location: 'Uttarkashi, Uttarakhand', severity: 'Medium', time: '1h ago', icon: '⚠️' },
];

const severityColor: Record<string, string> = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#eab308',
};

interface Props {
  onNavigate: (screen: string) => void;
}

const MapPreview = ({ onClose }: { onClose: () => void }) => {
  const markers = [
    { id: 1, type: 'incident', label: 'Monsoon Flood', x: 28, y: 22, color: '#3b82f6' },
    { id: 2, type: 'incident', label: 'Cyclone', x: 68, y: 38, color: '#06b6d4' },
    { id: 3, type: 'incident', label: 'Earthquake', x: 52, y: 60, color: '#f97316' },
    { id: 4, type: 'shelter', label: 'Delhi Shelter', x: 40, y: 42, color: '#22c55e' },
    { id: 5, type: 'shelter', label: 'Mumbai Shelter', x: 75, y: 65, color: '#22c55e' },
    { id: 6, type: 'shelter', label: 'Chennai Shelter', x: 22, y: 72, color: '#22c55e' },
    { id: 7, type: 'medical', label: 'AIIMS Delhi', x: 58, y: 30, color: '#f87171' },
    { id: 8, type: 'medical', label: 'KEM Hospital', x: 35, y: 55, color: '#f87171' },
  ];

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogContent sx={{ p: 0, bgcolor: '#111827', position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', top: 12, right: 12, zIndex: 10, bgcolor: 'rgba(0,0,0,0.5)', color: 'white' }}
        >
          <CloseIcon />
        </IconButton>
        <svg
          viewBox="0 0 100 100"
          style={{ width: '100%', height: 'auto', display: 'block', backgroundColor: '#1a202c' }}
        >
          {markers.map((marker) => (
            <g key={marker.id}>
              <circle cx={marker.x} cy={marker.y} r="4.5" fill={marker.color} opacity="0.3" />
              <circle cx={marker.x} cy={marker.y} r="3" fill={marker.color} />
            </g>
          ))}
        </svg>
      </DialogContent>
    </Dialog>
  );
};

export default function HomeScreen({ onNavigate }: Props) {
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2 }}>
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(239,68,68,0.12) 0%, transparent 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
              Emergency Response
            </Typography>
            <Typography variant="h5" sx={{ color: 'text.primary', mt: 0.25 }}>
              Disaster Response
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton
              sx={{
                bgcolor: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.25)',
                color: 'primary.main',
                width: 40,
                height: 40,
              }}
            >
              <NotificationsActiveIcon fontSize="small" />
            </IconButton>
            <Avatar
              sx={{
                bgcolor: 'primary.dark',
                width: 40,
                height: 40,
                fontSize: '0.85rem',
                fontWeight: 700,
              }}
            >
              OP
            </Avatar>
          </Stack>
        </Stack>
      </Box>

      {/* Emergency Alert Banner */}
      <Box sx={{ px: 2, mb: 2, animation: `${slideIn} 0.4s ease` }}>
        <Box
          sx={{
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(239,68,68,0.22) 0%, rgba(185,28,28,0.15) 100%)',
            border: '1px solid rgba(239,68,68,0.4)',
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            backdropFilter: 'blur(8px)',
          }}
        >
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              animation: `${pulse} 1.5s ease-in-out infinite`,
              flexShrink: 0,
            }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" sx={{ color: '#f87171', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
              Active Emergency Alert
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25, fontSize: '0.75rem' }}>
              3 active incidents · NDRF and relief teams deployed
            </Typography>
          </Box>
          <WarningAmberIcon sx={{ color: 'primary.light', fontSize: 20 }} />
        </Box>
      </Box>

      {/* Report Emergency Button */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<ReportProblemIcon />}
          onClick={() => onNavigate('report')}
          sx={{
            py: 2,
            fontSize: '1rem',
            fontWeight: 700,
            letterSpacing: 0.5,
            background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
            boxShadow: '0 4px 24px rgba(239,68,68,0.45)',
            borderRadius: 2,
            '&:hover': {
              background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
              boxShadow: '0 6px 32px rgba(239,68,68,0.6)',
            },
          }}
        >
          Report Emergency
        </Button>
      </Box>

      {/* Stats Row */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Stack direction="row" spacing={1.5}>
          {[
            { label: 'Active Incidents', value: '3', color: '#ef4444' },
            { label: 'Rescue Teams', value: '12', color: '#3b82f6' },
            { label: 'Shelters Open', value: '8', color: '#22c55e' },
          ].map((stat) => (
            <Card key={stat.label} sx={{ flex: 1, textAlign: 'center' }}>
              <CardContent sx={{ py: 1.5, px: 1, '&:last-child': { pb: 1.5 } }}>
                <Typography variant="h5" sx={{ color: stat.color, fontWeight: 800 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem', lineHeight: 1.2, display: 'block' }}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      {/* Active Incidents */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1.5}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Active Incidents
          </Typography>
          <Button
            size="small"
            endIcon={<ArrowForwardIosIcon sx={{ fontSize: '10px !important' }} />}
            onClick={() => onNavigate('dashboard')}
            sx={{ color: 'primary.light', fontSize: '0.72rem', p: 0.5, minWidth: 0 }}
          >
            View All
          </Button>
        </Stack>

        <Stack spacing={1.5}>
          {activeIncidents.map((incident) => (
            <Card key={incident.id}>
              <CardContent sx={{ py: 1.5, px: 2, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.3rem',
                      bgcolor: `${severityColor[incident.severity]}18`,
                      border: `1px solid ${severityColor[incident.severity]}30`,
                      flexShrink: 0,
                    }}
                  >
                    {incident.icon}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {incident.type}
                      </Typography>
                      <Chip
                        label={incident.severity}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.58rem',
                          bgcolor: `${severityColor[incident.severity]}20`,
                          color: severityColor[incident.severity],
                          border: `1px solid ${severityColor[incident.severity]}40`,
                          '& .MuiChip-label': { px: 0.75 },
                        }}
                      />
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={0.5} mt={0.25}>
                      <MyLocationIcon sx={{ fontSize: 11, color: 'text.secondary' }} />
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                        {incident.location}
                      </Typography>
                    </Stack>
                  </Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', flexShrink: 0 }}>
                    {incident.time}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      <Divider sx={{ mx: 2, mb: 2 }} />

      {/* Mini Map Preview */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1.5}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Live Incident Map
          </Typography>
          <Button
            size="small"
            onClick={() => setMapOpen(true)}
            sx={{ fontSize: '0.72rem', p: 0.5 }}
          >
            Enlarge
          </Button>
        </Stack>
        <Card
          onClick={() => setMapOpen(true)}
          sx={{
            cursor: 'pointer',
            borderRadius: 2,
            overflow: 'hidden',
            transition: 'transform 0.2s ease',
            '&:hover': {
              transform: 'scale(1.02)',
            },
          }}
        >
          <svg
            viewBox="0 0 100 100"
            style={{ width: '100%', height: 'auto', display: 'block', backgroundColor: '#1a202c' }}
          >
            {[
              { x: 28, y: 22, color: '#3b82f6' },
              { x: 68, y: 38, color: '#06b6d4' },
              { x: 52, y: 60, color: '#f97316' },
              { x: 40, y: 42, color: '#22c55e' },
              { x: 75, y: 65, color: '#22c55e' },
              { x: 22, y: 72, color: '#22c55e' },
              { x: 58, y: 30, color: '#f87171' },
              { x: 35, y: 55, color: '#f87171' },
            ].map((marker, i) => (
              <g key={i}>
                <circle cx={marker.x} cy={marker.y} r="4.5" fill={marker.color} opacity="0.3" />
                <circle cx={marker.x} cy={marker.y} r="3" fill={marker.color} />
              </g>
            ))}
          </svg>
        </Card>
      </Box>

      {/* Quick Access */}
      <Box sx={{ px: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          Quick Access
        </Typography>
        <Stack direction="row" spacing={1.5}>
          {[
            { label: 'Find Shelter', icon: <HomeIcon />, color: '#22c55e', action: () => onNavigate('shelter') },
            { label: 'View Map', icon: <MapIcon />, color: '#3b82f6', action: () => setMapOpen(true) },
            { label: 'Medical Aid', icon: <LocalHospitalIcon />, color: '#ef4444', action: () => onNavigate('dashboard') },
            { label: 'Rescue Teams', icon: <PeopleIcon />, color: '#f97316', action: () => onNavigate('dashboard') },
          ].map((item) => (
            <Box
              key={item.label}
              onClick={item.action}
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.75,
                p: 1.5,
                borderRadius: 2,
                bgcolor: `${item.color}10`,
                border: `1px solid ${item.color}25`,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: `${item.color}20`,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box sx={{ color: item.color, display: 'flex' }}>
                {item.icon}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6rem', textAlign: 'center', lineHeight: 1.2 }}>
                {item.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      {mapOpen && <MapPreview onClose={() => setMapOpen(false)} />}
    </Box>
  );
}
