import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import WaterIcon from '@mui/icons-material/Water';
import HomeIcon from '@mui/icons-material/Home';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import LayersIcon from '@mui/icons-material/Layers';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LandslideIcon from '@mui/icons-material/Landslide';
import { keyframes } from '@mui/material/styles';

const pulseRing = keyframes`
  0% { transform: scale(0.8); opacity: 0.8; }
  70% { transform: scale(2.5); opacity: 0; }
  100% { transform: scale(0.8); opacity: 0; }
`;

const markers = [
  { id: 1, type: 'incident', subtype: 'flood', label: 'Monsoon Flood', x: 28, y: 22, color: '#3b82f6', icon: '🌊', severity: 'Critical' },
  { id: 2, type: 'incident', subtype: 'cyclone', label: 'Cyclone', x: 68, y: 38, color: '#06b6d4', icon: '🌪️', severity: 'High' },
  { id: 3, type: 'incident', subtype: 'earthquake', label: 'Earthquake', x: 52, y: 60, color: '#f97316', icon: '⚠️', severity: 'Medium' },
  { id: 4, type: 'shelter', subtype: 'shelter', label: 'Delhi Shelter', x: 40, y: 42, color: '#22c55e', icon: '🏠', capacity: '350/350' },
  { id: 5, type: 'shelter', subtype: 'shelter', label: 'Mumbai Shelter', x: 75, y: 65, color: '#22c55e', icon: '🏠', capacity: '195/500' },
  { id: 6, type: 'shelter', subtype: 'shelter', label: 'Chennai Shelter', x: 22, y: 72, color: '#22c55e', icon: '🏠', capacity: '30/250' },
  { id: 7, type: 'medical', subtype: 'hospital', label: 'AIIMS Delhi', x: 58, y: 30, color: '#f87171', icon: '🏥', capacity: 'Available' },
  { id: 8, type: 'medical', subtype: 'hospital', label: 'KEM Hospital', x: 35, y: 55, color: '#f87171', icon: '🏥', capacity: 'Limited' },
];

const legendItems = [
  { label: 'Disaster Incidents', color: '#ef4444', icon: <WarningAmberIcon sx={{ fontSize: 14 }} /> },
  { label: 'Open Shelters', color: '#22c55e', icon: <HomeIcon sx={{ fontSize: 14 }} /> },
  { label: 'Medical Facilities', color: '#f87171', icon: <LocalHospitalIcon sx={{ fontSize: 14 }} /> },
];

const filterButtons = [
  { label: 'All', value: 'all' },
  { label: 'Incidents', value: 'incident' },
  { label: 'Shelters', value: 'shelter' },
  { label: 'Medical', value: 'medical' },
];

export default function MapScreen() {
  const [selectedMarker, setSelectedMarker] = useState<typeof markers[0] | null>(null);
  const [filter, setFilter] = useState('all');

  const visibleMarkers = filter === 'all' ? markers : markers.filter(m => m.type === filter);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(59,130,246,0.1) 0%, transparent 100%)',
          flexShrink: 0,
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
              Disaster Map
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Live Incident Map
            </Typography>
          </Box>
          <Stack direction="row" spacing={0.75}>
            <IconButton
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'text.secondary', width: 34, height: 34 }}
            >
              <LayersIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              sx={{ bgcolor: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', color: 'primary.light', width: 34, height: 34 }}
            >
              <MyLocationIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Box>

      {/* Filter Tabs */}
      <Box sx={{ px: 2, mb: 1.5 }}>
        <Stack direction="row" spacing={0.75}>
          {filterButtons.map((fb) => (
            <Chip
              key={fb.value}
              label={fb.label}
              size="small"
              onClick={() => setFilter(fb.value)}
              sx={{
                fontSize: '0.68rem',
                fontWeight: filter === fb.value ? 700 : 400,
                bgcolor: filter === fb.value ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.05)',
                color: filter === fb.value ? '#f87171' : 'text.secondary',
                border: `1px solid ${filter === fb.value ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.08)'}`,
                cursor: 'pointer',
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Map Container */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16/9',
            borderRadius: 3,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
            bgcolor: '#0d1b2a',
            backgroundImage: `
              radial-gradient(circle at 30% 40%, rgba(34,197,94,0.04) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(59,130,246,0.04) 0%, transparent 50%),
              linear-gradient(0deg, rgba(255,255,255,0.01) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 100% 100%, 30px 30px, 30px 30px',
          }}
        >
          {/* Terrain SVG overlay */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 100 56"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0, opacity: 0.12 }}
          >
            {/* Roads */}
            <path d="M0 28 Q25 24 50 28 Q75 32 100 28" stroke="#60a5fa" strokeWidth="0.5" fill="none" opacity="0.6" />
            <path d="M0 40 Q20 38 40 42 Q60 46 80 40 Q90 37 100 40" stroke="#60a5fa" strokeWidth="0.4" fill="none" opacity="0.4" />
            <path d="M30 0 Q34 20 32 56" stroke="#60a5fa" strokeWidth="0.4" fill="none" opacity="0.4" />
            <path d="M60 0 Q58 28 62 56" stroke="#60a5fa" strokeWidth="0.4" fill="none" opacity="0.4" />
            {/* Water */}
            <path d="M60 15 Q70 18 80 14 Q90 10 100 16" stroke="#3b82f6" strokeWidth="1" fill="rgba(59,130,246,0.15)" opacity="0.7" />
            {/* Green zones */}
            <circle cx="15" cy="45" r="8" fill="rgba(34,197,94,0.08)" />
            <circle cx="85" cy="20" r="12" fill="rgba(34,197,94,0.06)" />
          </svg>

          {/* Grid overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
              `,
              backgroundSize: '10% 10%',
            }}
          />

          {/* Markers */}
          {visibleMarkers.map((marker) => (
            <Box
              key={marker.id}
              onClick={() => setSelectedMarker(selectedMarker?.id === marker.id ? null : marker)}
              sx={{
                position: 'absolute',
                left: `${marker.x}%`,
                top: `${marker.y}%`,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              {/* Pulse ring for incidents */}
              {marker.type === 'incident' && (
                <Box
                  sx={{
                    position: 'absolute',
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    bgcolor: `${marker.color}40`,
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)',
                    animation: `${pulseRing} 2s ease-out infinite`,
                  }}
                />
              )}
              <Box
                sx={{
                  width: marker.type === 'incident' ? 32 : 26,
                  height: marker.type === 'incident' ? 32 : 26,
                  borderRadius: '50%',
                  bgcolor: `${marker.color}25`,
                  border: `2px solid ${marker.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: marker.type === 'incident' ? '0.9rem' : '0.7rem',
                  boxShadow: `0 0 12px ${marker.color}50`,
                  transition: 'transform 0.2s ease',
                  transform: selectedMarker?.id === marker.id ? 'scale(1.3)' : 'scale(1)',
                }}
              >
                {marker.icon}
              </Box>
            </Box>
          ))}

          {/* Zoom Controls */}
          <Stack
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'rgba(8,8,16,0.8)',
              borderRadius: 2,
              border: '1px solid rgba(255,255,255,0.1)',
              overflow: 'hidden',
            }}
          >
            <IconButton size="small" sx={{ color: 'text.secondary', borderRadius: 0, py: 0.5 }}>
              <ZoomInIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
            <IconButton size="small" sx={{ color: 'text.secondary', borderRadius: 0, py: 0.5 }}>
              <ZoomOutIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Stack>

          {/* Scale bar */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              left: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <Box sx={{ width: 40, height: 2, bgcolor: 'rgba(255,255,255,0.35)', borderRadius: 1 }} />
            <Typography sx={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.4)' }}>5 mi</Typography>
          </Box>

          {/* Compass */}
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 40,
              width: 22,
              height: 22,
              borderRadius: '50%',
              bgcolor: 'rgba(8,8,16,0.8)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ fontSize: '0.55rem', color: '#f87171', fontWeight: 800, lineHeight: 1 }}>N</Typography>
          </Box>
        </Box>
      </Box>

      {/* Selected Marker Info */}
      {selectedMarker && (
        <Box sx={{ px: 2, mb: 2 }}>
          <Card sx={{ borderLeft: `3px solid ${selectedMarker.color}` }}>
            <CardContent sx={{ py: 1.5, px: 2, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Typography sx={{ fontSize: '1.2rem' }}>{selectedMarker.icon}</Typography>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>{selectedMarker.label}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>
                      {selectedMarker.type === 'incident'
                        ? `Severity: ${selectedMarker.severity}`
                        : `Capacity: ${selectedMarker.capacity}`}
                    </Typography>
                  </Box>
                </Stack>
                <Button
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: '0.65rem',
                    borderColor: `${selectedMarker.color}50`,
                    color: selectedMarker.color,
                    py: 0.4,
                  }}
                >
                  Details
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      )}

      {/* Legend */}
      <Box sx={{ px: 2 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.6rem' }}>
          Map Legend
        </Typography>
        <Stack direction="row" spacing={2} mt={1} flexWrap="wrap" useFlexGap>
          {legendItems.map((item) => (
            <Stack key={item.label} direction="row" alignItems="center" spacing={0.75}>
              <Box
                sx={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  bgcolor: `${item.color}20`,
                  border: `1.5px solid ${item.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.color,
                }}
              >
                {item.icon}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                {item.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Quick incident summary */}
      <Box sx={{ px: 2, mt: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, fontSize: '0.8rem' }}>
          Incident Summary
        </Typography>
        <Stack direction="row" spacing={1.25}>
          {[
            { label: 'Floods', count: 1, icon: <WaterIcon sx={{ fontSize: 14 }} />, color: '#3b82f6' },
            { label: 'Cyclones', count: 1, icon: <WaterIcon sx={{ fontSize: 14 }} />, color: '#06b6d4' },
            { label: 'Earthquakes', count: 1, icon: <LandslideIcon sx={{ fontSize: 14 }} />, color: '#f97316' },
          ].map((s) => (
            <Card key={s.label} sx={{ flex: 1 }}>
              <CardContent sx={{ py: 1, px: 1.25, '&:last-child': { pb: 1 } }}>
                <Stack direction="row" alignItems="center" spacing={0.75}>
                  <Box sx={{ color: s.color, display: 'flex' }}>{s.icon}</Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: s.color, fontWeight: 800, fontSize: '0.9rem', display: 'block', lineHeight: 1 }}>
                      {s.count}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.58rem' }}>
                      {s.label}
                    </Typography>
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
