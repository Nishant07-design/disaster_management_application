import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import WaterIcon from '@mui/icons-material/Water';
import LandslideIcon from '@mui/icons-material/Landslide';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import PeopleIcon from '@mui/icons-material/People';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HeliIcon from '@mui/icons-material/AirplanemodeActive';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { keyframes } from '@mui/material/styles';

const fadeInUp = keyframes`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const incidents = [
  {
    id: 'EM-001',
    type: 'Monsoon Flood',
    icon: <WaterIcon />,
    location: 'Mumbai, Maharashtra',
    severity: 'Critical',
    severityColor: '#ef4444',
    affected: 2400,
    rescueTeams: 5,
    time: '12 min ago',
    status: 'Active',
    desc: 'Heavy rainfall, 60% area waterlogged. NDRF deployed.',
    progress: 35,
  },
  {
    id: 'EM-002',
    type: 'Cyclone',
    icon: <WaterIcon />,
    location: 'Chennai, Tamil Nadu',
    severity: 'High',
    severityColor: '#f97316',
    affected: 890,
    rescueTeams: 3,
    time: '28 min ago',
    status: 'Active',
    desc: '155 km/h winds. Coastal areas at risk.',
    progress: 60,
  },
  {
    id: 'EM-003',
    type: 'Earthquake',
    icon: <LandslideIcon />,
    location: 'Uttarkashi, Uttarakhand',
    severity: 'Medium',
    severityColor: '#eab308',
    affected: 340,
    rescueTeams: 2,
    time: '1h 15m ago',
    status: 'Monitoring',
    desc: '5.2 magnitude. Structural assessments in progress.',
    progress: 80,
  },
  {
    id: 'EM-004',
    type: 'Heat Wave',
    icon: <ThermostatIcon />,
    location: 'Delhi NCR',
    severity: 'Medium',
    severityColor: '#eab308',
    affected: 15000,
    rescueTeams: 2,
    time: '3h ago',
    status: 'Monitoring',
    desc: '47°C temperature. Cooling centers operating.',
    progress: 55,
  },
];

const rescueTeams = [
  { name: 'NDRF Team 1', type: 'Search & Rescue', members: 8, status: 'Deployed', color: '#ef4444', location: 'Mumbai' },
  { name: 'NDRF Team 2', type: 'Medical Response', members: 6, status: 'Deployed', color: '#f97316', location: 'Chennai' },
  { name: 'NDMA Helicopter', type: 'Air Support', members: 4, status: 'Deployed', color: '#3b82f6', location: 'Uttarkashi' },
  { name: 'Local Administration', type: 'Ground Support', members: 10, status: 'Standby', color: '#22c55e', location: 'Command Center' },
];

const statusColor = (s: string) => s === 'Active' ? '#ef4444' : s === 'Monitoring' ? '#eab308' : '#22c55e';

export default function DashboardScreen() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2 }}>
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(239,68,68,0.1) 0%, transparent 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
              Live Dashboard
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Incident Overview
            </Typography>
          </Box>
          <Chip
            icon={<TrendingUpIcon sx={{ fontSize: 14 }} />}
            label="Live"
            size="small"
            sx={{
              bgcolor: 'rgba(239,68,68,0.15)',
              color: '#f87171',
              border: '1px solid rgba(239,68,68,0.3)',
              fontWeight: 700,
              fontSize: '0.7rem',
            }}
          />
        </Stack>
      </Box>

      {/* Stats Grid */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Stack direction="row" spacing={1.5} mb={1.5}>
          <Card sx={{ flex: 1 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ bgcolor: 'rgba(239,68,68,0.15)', borderRadius: 1.5, p: 0.75, display: 'flex' }}>
                  <LocalFireDepartmentIcon sx={{ fontSize: 18, color: '#ef4444' }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>4</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>Active Incidents</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ flex: 1 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ bgcolor: 'rgba(59,130,246,0.15)', borderRadius: 1.5, p: 0.75, display: 'flex' }}>
                  <PeopleIcon sx={{ fontSize: 18, color: '#3b82f6' }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#3b82f6', lineHeight: 1 }}>12</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>Rescue Teams</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
        <Stack direction="row" spacing={1.5}>
          <Card sx={{ flex: 1 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ bgcolor: 'rgba(234,179,8,0.15)', borderRadius: 1.5, p: 0.75, display: 'flex' }}>
                  <PeopleIcon sx={{ fontSize: 18, color: '#eab308' }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#eab308', lineHeight: 1 }}>18.6K</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>People Affected</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
          <Card sx={{ flex: 1 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ bgcolor: 'rgba(34,197,94,0.15)', borderRadius: 1.5, p: 0.75, display: 'flex' }}>
                  <LocalHospitalIcon sx={{ fontSize: 18, color: '#22c55e' }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#22c55e', lineHeight: 1 }}>8</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>Shelters Open</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>

      {/* Incident Cards */}
      <Box sx={{ px: 2, mb: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
          Active Incidents
        </Typography>
        <Stack spacing={1.5}>
          {incidents.map((inc, i) => (
            <Card
              key={inc.id}
              sx={{
                borderLeft: `3px solid ${inc.severityColor}`,
                animation: `${fadeInUp} ${0.3 + i * 0.1}s ease both`,
              }}
            >
              <CardContent sx={{ py: 1.75, px: 2, '&:last-child': { pb: 1.75 } }}>
                <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: 2,
                      bgcolor: `${inc.severityColor}18`,
                      border: `1px solid ${inc.severityColor}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: inc.severityColor,
                      flexShrink: 0,
                    }}
                  >
                    {inc.icon}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" mb={0.5}>
                      <Stack direction="row" alignItems="center" spacing={0.75}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{inc.type}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>#{inc.id}</Typography>
                      </Stack>
                      <Chip
                        label={inc.status}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.58rem',
                          bgcolor: `${statusColor(inc.status)}20`,
                          color: statusColor(inc.status),
                          border: `1px solid ${statusColor(inc.status)}35`,
                          '& .MuiChip-label': { px: 0.75 },
                        }}
                      />
                    </Stack>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', display: 'block', mb: 0.75 }}>
                      📍 {inc.location}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', display: 'block', mb: 1 }}>
                      {inc.desc}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={2} mb={0.75}>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <PeopleIcon sx={{ fontSize: 11, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                          {inc.affected.toLocaleString()} affected
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <DirectionsCarIcon sx={{ fontSize: 11, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                          {inc.rescueTeams} teams
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <AccessTimeIcon sx={{ fontSize: 11, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                          {inc.time}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6rem', minWidth: 80 }}>
                        Response: {inc.progress}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={inc.progress}
                        sx={{
                          flex: 1,
                          '& .MuiLinearProgress-bar': { bgcolor: inc.severityColor },
                        }}
                      />
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      <Divider sx={{ mx: 2, mb: 2 }} />

      {/* Rescue Teams */}
      <Box sx={{ px: 2 }}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
          <HeliIcon sx={{ fontSize: 18, color: 'primary.light' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Rescue Teams</Typography>
        </Stack>
        <Stack spacing={1.25}>
          {rescueTeams.map((team) => (
            <Card key={team.name}>
              <CardContent sx={{ py: 1.25, px: 2, '&:last-child': { pb: 1.25 } }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: `${team.color}20`,
                      color: team.color,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      border: `1px solid ${team.color}30`,
                    }}
                  >
                    {team.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{team.name}</Typography>
                      <Chip
                        label={team.status}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.58rem',
                          bgcolor: team.status === 'Deployed' ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)',
                          color: team.status === 'Deployed' ? '#f87171' : '#4ade80',
                          '& .MuiChip-label': { px: 0.75 },
                        }}
                      />
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1.5} mt={0.25}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                        {team.type}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                        {team.members} members
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                        📍 {team.location}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
