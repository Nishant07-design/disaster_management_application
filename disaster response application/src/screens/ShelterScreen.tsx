import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import WifiIcon from '@mui/icons-material/Wifi';
import PeopleIcon from '@mui/icons-material/People';
import DirectionsIcon from '@mui/icons-material/Directions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import FilterListIcon from '@mui/icons-material/FilterList';

const shelters = [
  {
    id: 1,
    name: 'Mumbai Municipal Hall',
    address: 'Dadar, Mumbai, Maharashtra',
    capacity: 350,
    occupied: 280,
    distance: '1.2 mi',
    food: true,
    medical: true,
    wifi: true,
    pets: false,
    status: 'Open',
    phone: '(022) 2345-6789',
    hours: '24/7',
    lastUpdated: '5 min ago',
  },
  {
    id: 2,
    name: 'Chennai Public School',
    address: 'Annanagar, Chennai, Tamil Nadu',
    capacity: 500,
    occupied: 195,
    distance: '2.4 mi',
    food: true,
    medical: false,
    wifi: true,
    pets: true,
    status: 'Open',
    phone: '(044) 4321-5678',
    hours: '24/7',
    lastUpdated: '12 min ago',
  },
  {
    id: 3,
    name: 'Indira Gandhi Stadium',
    address: 'Delhi NCR',
    capacity: 1200,
    occupied: 1140,
    distance: '3.7 mi',
    food: true,
    medical: true,
    wifi: true,
    pets: false,
    status: 'Near Capacity',
    phone: '(011) 5432-1098',
    hours: '24/7',
    lastUpdated: '2 min ago',
  },
  {
    id: 4,
    name: 'State Welfare Center',
    address: 'Kolkata, West Bengal',
    capacity: 250,
    occupied: 30,
    distance: '4.1 mi',
    food: false,
    medical: false,
    wifi: false,
    pets: true,
    status: 'Open',
    phone: '(033) 6543-2109',
    hours: '6am - 10pm',
    lastUpdated: '20 min ago',
  },
  {
    id: 5,
    name: 'Hyderabad Convention Center',
    address: 'Hyderabad, Telangana',
    capacity: 800,
    occupied: 800,
    distance: '5.8 mi',
    food: true,
    medical: true,
    wifi: true,
    pets: false,
    status: 'Full',
    phone: '(040) 7654-3210',
    hours: '24/7',
    lastUpdated: '1 min ago',
  },
];

const statusColor = (s: string) => {
  if (s === 'Open') return '#22c55e';
  if (s === 'Near Capacity') return '#f97316';
  return '#ef4444';
};

const occupancyColor = (pct: number) => {
  if (pct < 60) return '#22c55e';
  if (pct < 85) return '#f97316';
  return '#ef4444';
};

export default function ShelterScreen() {
  const [search, setSearch] = useState('');

  const filtered = shelters.filter(
    (s) =>
      search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2 }}>
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(34,197,94,0.1) 0%, transparent 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
              Emergency Shelters
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Find Shelter
            </Typography>
          </Box>
          <Chip
            icon={<HomeIcon sx={{ fontSize: 14 }} />}
            label="8 Open"
            size="small"
            sx={{
              bgcolor: 'rgba(34,197,94,0.15)',
              color: '#4ade80',
              border: '1px solid rgba(34,197,94,0.3)',
              fontWeight: 700,
              fontSize: '0.7rem',
            }}
          />
        </Stack>
      </Box>

      {/* Location + Search */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Box
          sx={{
            borderRadius: 2,
            bgcolor: 'rgba(34,197,94,0.08)',
            border: '1px solid rgba(34,197,94,0.2)',
            p: 1.25,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1.5,
          }}
        >
          <MyLocationIcon sx={{ fontSize: 16, color: '#4ade80' }} />
          <Typography variant="caption" sx={{ color: '#4ade80', fontSize: '0.72rem' }}>
            Using location: India · Updated just now
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <TextField
            fullWidth
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search shelters..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'rgba(255,255,255,0.04)',
                borderRadius: 2,
                '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
              },
            }}
          />
          <Button
            variant="outlined"
            sx={{
              minWidth: 42,
              px: 1.5,
              borderColor: 'rgba(255,255,255,0.15)',
              color: 'text.secondary',
              borderRadius: 2,
            }}
          >
            <FilterListIcon fontSize="small" />
          </Button>
        </Stack>
      </Box>

      {/* Summary Stats */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Stack direction="row" spacing={1.25}>
          {[
            { label: 'Total Shelters', value: '8', color: '#3b82f6' },
            { label: 'Available Beds', value: '1,240', color: '#22c55e' },
            { label: 'With Medical', value: '5', color: '#ef4444' },
          ].map((s) => (
            <Card key={s.label} sx={{ flex: 1 }}>
              <CardContent sx={{ py: 1.25, px: 1.25, '&:last-child': { pb: 1.25 }, textAlign: 'center' }}>
                <Typography variant="h6" sx={{ color: s.color, fontWeight: 800, fontSize: '1.1rem' }}>{s.value}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.58rem', display: 'block', lineHeight: 1.2 }}>
                  {s.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      <Divider sx={{ mx: 2, mb: 2 }} />

      {/* Shelter Cards */}
      <Box sx={{ px: 2 }}>
        <Stack spacing={1.75}>
          {filtered.map((shelter) => {
            const pct = Math.round((shelter.occupied / shelter.capacity) * 100);
            const sc = statusColor(shelter.status);
            const oc = occupancyColor(pct);
            return (
              <Card key={shelter.id} sx={{ borderLeft: `3px solid ${sc}` }}>
                <CardContent sx={{ py: 1.75, px: 2, '&:last-child': { pb: 1.75 } }}>
                  {/* Title Row */}
                  <Stack direction="row" alignItems="flex-start" justifyContent="space-between" mb={1}>
                    <Box sx={{ flex: 1, pr: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                        {shelter.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>
                        📍 {shelter.address}
                      </Typography>
                    </Box>
                    <Stack alignItems="flex-end" spacing={0.5} flexShrink={0}>
                      <Chip
                        label={shelter.status}
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.58rem',
                          bgcolor: `${sc}18`,
                          color: sc,
                          border: `1px solid ${sc}35`,
                          '& .MuiChip-label': { px: 0.75 },
                        }}
                      />
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>
                        {shelter.distance}
                      </Typography>
                    </Stack>
                  </Stack>

                  {/* Occupancy */}
                  <Box sx={{ mb: 1.25 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" mb={0.5}>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <PeopleIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                          Occupancy
                        </Typography>
                      </Stack>
                      <Typography variant="caption" sx={{ color: oc, fontWeight: 700, fontSize: '0.65rem' }}>
                        {shelter.occupied} / {shelter.capacity} ({pct}%)
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{ '& .MuiLinearProgress-bar': { bgcolor: oc } }}
                    />
                  </Box>

                  {/* Amenities */}
                  <Stack direction="row" spacing={0.75} mb={1.25} flexWrap="wrap" useFlexGap>
                    {[
                      { label: 'Food', icon: <RestaurantIcon sx={{ fontSize: 11 }} />, available: shelter.food },
                      { label: 'Medical', icon: <LocalHospitalIcon sx={{ fontSize: 11 }} />, available: shelter.medical },
                      { label: 'WiFi', icon: <WifiIcon sx={{ fontSize: 11 }} />, available: shelter.wifi },
                      { label: 'Pets OK', icon: shelter.pets ? <CheckCircleIcon sx={{ fontSize: 11 }} /> : <CancelIcon sx={{ fontSize: 11 }} />, available: shelter.pets },
                    ].map((a) => (
                      <Stack
                        key={a.label}
                        direction="row"
                        alignItems="center"
                        spacing={0.4}
                        sx={{
                          px: 0.75,
                          py: 0.35,
                          borderRadius: 1,
                          bgcolor: a.available ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${a.available ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.06)'}`,
                        }}
                      >
                        <Box sx={{ color: a.available ? '#4ade80' : '#475569', display: 'flex', alignItems: 'center' }}>
                          {a.icon}
                        </Box>
                        <Typography variant="caption" sx={{ color: a.available ? '#4ade80' : '#475569', fontSize: '0.6rem', fontWeight: 600 }}>
                          {a.label}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  {/* Footer */}
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack spacing={0.25}>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>
                        ⏰ {shelter.hours} · Updated {shelter.lastUpdated}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.62rem' }}>
                        📞 {shelter.phone}
                      </Typography>
                    </Stack>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<DirectionsIcon sx={{ fontSize: 14 }} />}
                      disabled={shelter.status === 'Full'}
                      sx={{
                        fontSize: '0.65rem',
                        py: 0.5,
                        borderColor: shelter.status === 'Full' ? 'rgba(255,255,255,0.08)' : 'rgba(34,197,94,0.35)',
                        color: shelter.status === 'Full' ? 'text.disabled' : '#4ade80',
                        '&:hover': { borderColor: '#4ade80', bgcolor: 'rgba(34,197,94,0.08)' },
                      }}
                    >
                      Directions
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
