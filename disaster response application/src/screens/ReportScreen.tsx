import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MyLocationIcon from '@mui/icons-material/MyLocation';

const disasterTypes = [
  { value: 'flood', label: '🌊 Monsoon Flood', color: '#3b82f6' },
  { value: 'cyclone', label: '🌪️ Cyclone', color: '#06b6d4' },
  { value: 'earthquake', label: '⚠️ Earthquake', color: '#f97316' },
  { value: 'landslide', label: '⛰️ Landslide', color: '#84cc16' },
  { value: 'heatwave', label: '🌡️ Heat Wave', color: '#ef4444' },
  { value: 'drought', label: '🏜️ Drought', color: '#eab308' },
  { value: 'chemical', label: '☢️ Chemical Spill', color: '#22c55e' },
  { value: 'other', label: '🚨 Other Emergency', color: '#94a3b8' },
];

const severityLevels = [
  { value: 'low', label: 'Low', color: '#22c55e', desc: 'No immediate danger' },
  { value: 'medium', label: 'Medium', color: '#eab308', desc: 'Caution needed' },
  { value: 'high', label: 'High', color: '#f97316', desc: 'Evacuation advised' },
  { value: 'critical', label: 'Critical', color: '#ef4444', desc: 'Immediate threat to life' },
];

interface Props {
  onNavigate: (screen: string) => void;
}

export default function ReportScreen({ onNavigate }: Props) {
  const [disasterType, setDisasterType] = useState('');
  const [severity, setSeverity] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!disasterType || !severity || !location) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const handleReset = () => {
    setSubmitted(false);
    setDisasterType('');
    setSeverity('');
    setLocation('');
    setDescription('');
  };

  if (submitted) {
    return (
      <Box
        sx={{
          minHeight: '100%',
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          px: 3,
          gap: 3,
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            bgcolor: 'rgba(34,197,94,0.15)',
            border: '2px solid rgba(34,197,94,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 44, color: 'success.main' }} />
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            Report Submitted
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Your emergency report has been sent to local authorities and rescue teams.
          </Typography>
          <Typography variant="caption" sx={{ color: 'primary.light', display: 'block', mt: 1 }}>
            Reference ID: #EM-{Math.random().toString(36).substr(2, 6).toUpperCase()}
          </Typography>
        </Box>
        <Card sx={{ width: '100%' }}>
          <CardContent>
            <Stack spacing={1.5}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Type</Typography>
                <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {disasterTypes.find(d => d.value === disasterType)?.label}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Severity</Typography>
                <Chip
                  label={severity.charAt(0).toUpperCase() + severity.slice(1)}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: '0.62rem',
                    bgcolor: `${severityLevels.find(s => s.value === severity)?.color}20`,
                    color: severityLevels.find(s => s.value === severity)?.color,
                    '& .MuiChip-label': { px: 0.75 },
                  }}
                />
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Location</Typography>
                <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600, maxWidth: '60%', textAlign: 'right' }}>
                  {location}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Status</Typography>
                <Chip
                  label="Dispatching Teams"
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: '0.62rem',
                    bgcolor: 'rgba(59,130,246,0.2)',
                    color: '#60a5fa',
                    '& .MuiChip-label': { px: 0.75 },
                  }}
                />
              </Stack>
            </Stack>
          </CardContent>
        </Card>
        <Stack spacing={1.5} width="100%">
          <Button variant="contained" onClick={handleReset} fullWidth>
            Submit Another Report
          </Button>
          <Button variant="outlined" onClick={() => onNavigate('home')} fullWidth sx={{ borderColor: 'rgba(255,255,255,0.15)', color: 'text.secondary' }}>
            Back to Home
          </Button>
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2 }}>
      {/* Header */}
      <Box
        sx={{
          px: 2,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(239,68,68,0.1) 0%, transparent 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <IconButton
            onClick={() => onNavigate('home')}
            sx={{ color: 'text.secondary', bgcolor: 'rgba(255,255,255,0.05)', width: 36, height: 36 }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Report Emergency</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              All fields marked * are required
            </Typography>
          </Box>
        </Stack>
      </Box>

      {submitting && <LinearProgress color="primary" sx={{ mx: 2, mb: 1, borderRadius: 1 }} />}

      <Stack spacing={2} sx={{ px: 2 }}>
        {/* Disaster Type */}
        <FormControl fullWidth>
          <InputLabel sx={{ color: 'text.secondary' }}>Disaster Type *</InputLabel>
          <Select
            value={disasterType}
            label="Disaster Type *"
            onChange={(e) => setDisasterType(e.target.value)}
            sx={{
              bgcolor: 'rgba(255,255,255,0.04)',
              borderRadius: 2,
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.1)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.25)' },
            }}
            MenuProps={{
              PaperProps: {
                sx: { bgcolor: '#1a1a2e', border: '1px solid rgba(255,255,255,0.08)' },
              },
            }}
          >
            {disasterTypes.map((type) => (
              <MenuItem key={type.value} value={type.value}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Typography>{type.label}</Typography>
                </Stack>
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Location */}
        <Box>
          <TextField
            fullWidth
            label="Location *"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter address or coordinates"
            InputProps={{
              startAdornment: <LocationOnIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 18 }} />,
              endAdornment: (
                <IconButton size="small" sx={{ color: 'primary.light' }} onClick={() => setLocation('37.7749° N, 122.4194° W')}>
                  <MyLocationIcon fontSize="small" />
                </IconButton>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'rgba(255,255,255,0.04)',
                borderRadius: 2,
                '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.25)' },
              },
              '& .MuiInputLabel-root': { color: 'text.secondary' },
            }}
          />
        </Box>

        {/* Severity */}
        <Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
            Severity Level *
          </Typography>
          <Stack direction="row" spacing={1}>
            {severityLevels.map((level) => (
              <Box
                key={level.value}
                onClick={() => setSeverity(level.value)}
                sx={{
                  flex: 1,
                  p: 1,
                  borderRadius: 2,
                  border: `1.5px solid ${severity === level.value ? level.color : 'rgba(255,255,255,0.08)'}`,
                  bgcolor: severity === level.value ? `${level.color}15` : 'rgba(255,255,255,0.03)',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.2s ease',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: severity === level.value ? level.color : 'text.secondary',
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    display: 'block',
                  }}
                >
                  {level.label}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.55rem', lineHeight: 1.2, display: 'block', mt: 0.25 }}>
                  {level.desc}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Description */}
        <TextField
          fullWidth
          label="Description"
          multiline
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the situation, number of people affected, immediate dangers..."
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'rgba(255,255,255,0.04)',
              borderRadius: 2,
              '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
              '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.25)' },
            },
            '& .MuiInputLabel-root': { color: 'text.secondary' },
          }}
        />

        {/* Upload Image */}
        <Card
          sx={{
            border: '1.5px dashed rgba(255,255,255,0.15) !important',
            bgcolor: 'rgba(255,255,255,0.02) !important',
            cursor: 'pointer',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.05) !important' },
            transition: 'all 0.2s',
          }}
        >
          <CardContent sx={{ textAlign: 'center', py: 3, '&:last-child': { pb: 3 } }}>
            <AddPhotoAlternateIcon sx={{ fontSize: 36, color: 'text.secondary', mb: 1 }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              Upload Photos / Evidence
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.7 }}>
              JPG, PNG or MP4 · Max 50MB
            </Typography>
          </CardContent>
        </Card>

        {/* Submit */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<SendIcon />}
          onClick={handleSubmit}
          disabled={!disasterType || !severity || !location || submitting}
          sx={{
            py: 1.75,
            fontSize: '1rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
            boxShadow: '0 4px 20px rgba(239,68,68,0.35)',
            '&:disabled': {
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.3)',
            },
          }}
        >
          {submitting ? 'Submitting Report...' : 'Submit Emergency Report'}
        </Button>
      </Stack>
    </Box>
  );
}
