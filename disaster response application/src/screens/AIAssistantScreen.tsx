import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import SendIcon from '@mui/icons-material/Send';
import LanguageIcon from '@mui/icons-material/Language';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import WaterIcon from '@mui/icons-material/Water';
import LandslideIcon from '@mui/icons-material/Landslide';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WindPowerIcon from '@mui/icons-material/WindPower';
import ShieldIcon from '@mui/icons-material/Shield';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const languages = ['English', 'हिंदी'];

const disasterGuides = [
  {
    type: 'Wildfire',
    typeHi: 'दावानल',
    icon: <LocalFireDepartmentIcon />,
    color: '#ef4444',
    steps: [
      'Evacuate immediately if ordered — do not delay to pack',
      'Close all windows and doors to slow fire spread',
      'Wear N95 mask or wet cloth to filter smoke',
      'Follow evacuation routes — avoid roads near fire',
      'Turn on headlights and hazard lights while driving',
      'Do NOT return home until authorities say it\'s safe',
    ],
    stepsHi: [
      'निर्दिष्ट होने पर तुरंत खाली करें — पैकिंग में देरी न करें',
      'आग के फैलाव को धीमा करने के लिए सभी खिड़कियां और दरवाजे बंद करें',
      'धुएं को छानने के लिए N95 मास्क या गीले कपड़े का उपयोग करें',
      'निकासी मार्गों का पालन करें — आग के निकट सड़कों से बचें',
      'ड्राइविंग करते समय हेडलाइट और हैजर्ड लाइट चालू करें',
      'अधिकारियों के अनुमति तक घर में न लौटें',
    ],
    tips: ['Leave early — fires spread faster than you can run', 'Wear natural fiber clothing (cotton, wool)', 'Fill bathtub with water before leaving'],
    tipsHi: ['जल्दी जाएं — आग आपसे तेज दौड़ती है', 'प्राकृतिक फाइबर कपड़े पहनें (सूती, ऊन)', 'निकलने से पहले बाथटब को पानी से भरें'],
  },
  {
    type: 'Flash Flood',
    typeHi: 'अचानक बाढ़',
    icon: <WaterIcon />,
    color: '#3b82f6',
    steps: [
      'Move to higher ground immediately',
      'Never attempt to walk through flowing water',
      'Abandon your car if water is rising',
      'Stay away from storm drains and streams',
      'Do not touch electrical equipment if wet',
      'Listen to emergency broadcasts for updates',
    ],
    stepsHi: [
      'तुरंत ऊंची जमीन पर जाएं',
      'कभी भी बहते पानी से नहीं गुजरने का प्रयास न करें',
      'यदि पानी बढ़ रहा है तो अपनी कार छोड़ दें',
      'तूफान नालों और नदियों से दूर रहें',
      'यदि गीला हो तो विद्युत उपकरण को न छुएं',
      'अपडेट के लिए आपातकाल प्रसारण सुनें',
    ],
    tips: ['6 inches of water can knock you down', 'Just 2 feet of water can carry away a vehicle', 'Flood waters can be contaminated'],
    tipsHi: ['15 सेमी पानी आपको गिरा सकता है', 'सिर्फ 60 सेमी पानी वाहन को दूर ले जा सकता है', 'बाढ़ का पानी दूषित हो सकता है'],
  },
  {
    type: 'Earthquake',
    typeHi: 'भूकंप',
    icon: <LandslideIcon />,
    color: '#f97316',
    steps: [
      'DROP, COVER and HOLD ON immediately',
      'Get under a sturdy table or against interior wall',
      'Stay away from windows and heavy objects',
      'After shaking stops, check for injuries first',
      'Exit building carefully — watch for falling debris',
      'Expect aftershocks and prepare for them',
    ],
    stepsHi: [
      'तुरंत गिरें, ढकें और पकड़ें',
      'मजबूत मेज के नीचे या दीवार के पास जाएं',
      'खिड़कियों और भारी वस्तुओं से दूर रहें',
      'कांपना बंद होने के बाद पहले चोटों की जांच करें',
      'सावधानी से इमारत से बाहर निकलें — गिरने वाले मलबे पर ध्यान दें',
      'झटके की उम्मीद करें और तैयार रहें',
    ],
    tips: ['Most injuries from falling objects, not ground movement', 'Doorways are NOT safer than under a table', 'Don\'t use elevators after an earthquake'],
    tipsHi: ['अधिकांश चोटें जमीन की गति से नहीं, गिरने वाली वस्तुओं से होती हैं', 'दरवाजे मेज के नीचे से सुरक्षित नहीं हैं', 'भूकंप के बाद लिफ्ट का उपयोग न करें'],
  },
  {
    type: 'Heat Wave',
    typeHi: 'तापमान लहर',
    icon: <ThermostatIcon />,
    color: '#eab308',
    steps: [
      'Stay indoors in air-conditioned spaces',
      'Drink water frequently, avoid alcohol',
      'Wear loose, light-colored, breathable clothing',
      'Never leave children or pets in vehicles',
      'Check on elderly neighbors and vulnerable people',
      'Recognize heat exhaustion: heavy sweating, weakness',
    ],
    stepsHi: [
      'एयर-कंडीशनड स्थानों में घर के अंदर रहें',
      'बार-बार पानी पिएं, शराब से बचें',
      'ढीले, हल्के रंग के, सांस लेने योग्य कपड़े पहनें',
      'कभी भी वाहनों में बच्चों या पालतू जानवरों को न छोड़ें',
      'बुजुर्ग पड़ोसियों और कमजोर लोगों की जांच करें',
      'गर्मी की थकान को पहचानें: भारी पसीना, कमजोरी',
    ],
    tips: ['Heat stroke is a medical emergency — call 911', 'Cool down in public libraries, malls, or cooling centers', 'Avoid strenuous activity during peak heat hours'],
    tipsHi: ['हीट स्ट्रोक एक चिकित्सा आपातकाल है — 112 कॉल करें', 'सार्वजनिक पुस्तकालयों, मॉल, या शीतलन केंद्रों में ठंडा हों', 'शीर्ष गर्मी के घंटों में कठोर गतिविधि से बचें'],
  },
  {
    type: 'Cyclone',
    typeHi: 'चक्रवात',
    icon: <WindPowerIcon />,
    color: '#06b6d4',
    steps: [
      'Go to lowest floor and interior room immediately',
      'Get into a bathtub and cover with mattress',
      'Stay away from windows at all costs',
      'If outside, lie flat in a low-lying ditch',
      'Do not shelter under overpasses or bridges',
      'After cyclone passes, watch for downed power lines',
    ],
    stepsHi: [
      'तुरंत सबसे निचली मंजिल और आंतरिक कमरे में जाएं',
      'बाथटब में जाएं और गद्दे से ढकें',
      'किसी भी कीमत पर खिड़कियों से दूर रहें',
      'यदि बाहर हों, तो कम क्षेत्र में समतल झूठ बोलें',
      'ऑवरपास या पुलों के नीचे आश्रय न लें',
      'चक्रवात के बाद, खस्ताहाल बिजली लाइनों पर ध्यान दें',
    ],
    tips: ['Mobile homes are NOT safe during cyclones', 'A cyclone watch means conditions are favorable', 'A cyclone warning means one has been spotted'],
    tipsHi: ['मोबाइल घर चक्रवात के दौरान सुरक्षित नहीं हैं', 'चक्रवात चेतावनी का मतलब है कि परिस्थितियां अनुकूल हैं', 'चक्रवात सावधानी का मतलब है कि एक की पहचान की गई है'],
  },
];

type Message = { role: 'assistant' | 'user'; text: string };

const aiMessages: Message[] = [
  { role: 'assistant', text: 'Hello! I\'m your AI Safety Assistant. I can provide real-time guidance for disaster situations. What type of emergency are you facing?' },
];

export default function AIAssistantScreen() {
  const [selectedLang, setSelectedLang] = useState('English');
  const [expandedGuide, setExpandedGuide] = useState<string | null>('Wildfire');
  const [messages, setMessages] = useState<Message[]>(aiMessages);
  const [input, setInput] = useState('');
  const [showChat, setShowChat] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages: Message[] = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setTimeout(() => {
      setMessages([...newMessages, {
        role: 'assistant',
        text: 'Based on your situation, I recommend following the evacuation protocol immediately. Move to higher ground, bring emergency supplies, and contact local authorities at 911. Stay calm and follow the designated emergency routes.',
      }]);
    }, 1000);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100%', pb: 2 }}>
      {/* Header */}
      <Box
        sx={{
          px: 2.5,
          pt: 3,
          pb: 2,
          background: 'linear-gradient(180deg, rgba(59,130,246,0.1) 0%, transparent 100%)',
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                bgcolor: 'rgba(59,130,246,0.15)',
                border: '1px solid rgba(59,130,246,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SmartToyIcon sx={{ color: '#3b82f6', fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
                AI Powered
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Safety Assistant
              </Typography>
            </Box>
          </Stack>
          <Button
            size="small"
            variant={showChat ? 'contained' : 'outlined'}
            onClick={() => setShowChat(!showChat)}
            sx={{
              fontSize: '0.7rem',
              borderColor: 'rgba(59,130,246,0.4)',
              color: showChat ? 'white' : '#60a5fa',
              bgcolor: showChat ? '#3b82f6' : 'transparent',
            }}
          >
            {showChat ? 'Guides' : 'Chat'}
          </Button>
        </Stack>
      </Box>

      {/* Language Selector */}
      <Box sx={{ px: 2, mb: 2 }}>
        <Stack direction="row" alignItems="center" spacing={1} mb={1}>
          <LanguageIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>Language</Typography>
        </Stack>
        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
          {languages.map((lang) => (
            <Chip
              key={lang}
              label={lang}
              size="small"
              onClick={() => setSelectedLang(lang)}
              sx={{
                fontSize: '0.68rem',
                bgcolor: selectedLang === lang ? 'rgba(59,130,246,0.25)' : 'rgba(255,255,255,0.05)',
                color: selectedLang === lang ? '#60a5fa' : 'text.secondary',
                border: `1px solid ${selectedLang === lang ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.08)'}`,
                cursor: 'pointer',
                fontWeight: selectedLang === lang ? 700 : 400,
              }}
            />
          ))}
        </Box>
      </Box>

      {showChat ? (
        /* Chat Interface */
        <Box sx={{ px: 2 }}>
          <Card sx={{ mb: 2 }}>
            <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack spacing={1.5} sx={{ maxHeight: 320, overflowY: 'auto' }}>
                {messages.map((msg, i) => (
                  <Stack
                    key={i}
                    direction={msg.role === 'assistant' ? 'row' : 'row-reverse'}
                    spacing={1}
                    alignItems="flex-start"
                  >
                    {msg.role === 'assistant' && (
                      <Avatar sx={{ width: 28, height: 28, bgcolor: 'rgba(59,130,246,0.2)', flexShrink: 0 }}>
                        <SmartToyIcon sx={{ fontSize: 16, color: '#3b82f6' }} />
                      </Avatar>
                    )}
                    <Box
                      sx={{
                        maxWidth: '80%',
                        p: 1.25,
                        borderRadius: 2,
                        bgcolor: msg.role === 'assistant' ? 'rgba(59,130,246,0.12)' : 'rgba(239,68,68,0.12)',
                        border: `1px solid ${msg.role === 'assistant' ? 'rgba(59,130,246,0.2)' : 'rgba(239,68,68,0.2)'}`,
                      }}
                    >
                      <Typography variant="caption" sx={{ color: 'text.primary', fontSize: '0.72rem', lineHeight: 1.5 }}>
                        {msg.text}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              size="small"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={selectedLang === 'English' ? 'Describe your emergency situation...' : 'अपनी आपातकाल स्थिति का वर्णन करें...'}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255,255,255,0.04)',
                  borderRadius: 2,
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.25)' },
                },
              }}
            />
            <IconButton
              onClick={handleSend}
              sx={{
                bgcolor: '#3b82f6',
                color: 'white',
                borderRadius: 2,
                '&:hover': { bgcolor: '#2563eb' },
              }}
            >
              <SendIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Box>
      ) : (
        /* Safety Guides */
        <Box sx={{ px: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
            <ShieldIcon sx={{ fontSize: 18, color: 'primary.light' }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {selectedLang === 'English' ? 'Emergency Safety Guides' : 'आपातकाल सुरक्षा गाइड'}
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            {disasterGuides.map((guide) => {
              const isEn = selectedLang === 'English';
              const guideType = isEn ? guide.type : guide.typeHi;
              return (
              <Card key={guide.type} sx={{ borderLeft: `3px solid ${guide.color}` }}>
                <CardContent
                  sx={{ py: 1.5, px: 2, '&:last-child': { pb: expandedGuide === guide.type ? 1.5 : 1.5 }, cursor: 'pointer' }}
                  onClick={() => setExpandedGuide(expandedGuide === guide.type ? null : guide.type)}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: 1.5,
                          bgcolor: `${guide.color}18`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: guide.color,
                        }}
                      >
                        {guide.icon}
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{guideType}</Typography>
                    </Stack>
                    {expandedGuide === guide.type ? (
                      <ExpandLessIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    ) : (
                      <ExpandMoreIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                    )}
                  </Stack>

                  {expandedGuide === guide.type && (
                    <Box sx={{ mt: 1.5 }}>
                      <Typography variant="caption" sx={{ color: guide.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.62rem' }}>
                        {isEn ? 'Safety Steps' : 'सुरक्षा कदम'}
                      </Typography>
                      <Stack spacing={0.75} sx={{ mt: 1 }}>
                        {(isEn ? guide.steps : guide.stepsHi).map((step, idx) => (
                          <Stack key={idx} direction="row" spacing={1} alignItems="flex-start">
                            <Box
                              sx={{
                                minWidth: 18,
                                height: 18,
                                borderRadius: '50%',
                                bgcolor: `${guide.color}25`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mt: 0.1,
                              }}
                            >
                              <Typography sx={{ fontSize: '0.55rem', color: guide.color, fontWeight: 800 }}>
                                {idx + 1}
                              </Typography>
                            </Box>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', lineHeight: 1.5 }}>
                              {step}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                      <Divider sx={{ my: 1.25 }} />
                      <Typography variant="caption" sx={{ color: guide.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.62rem' }}>
                        {isEn ? 'Critical Tips' : 'महत्वपूर्ण सुझाव'}
                      </Typography>
                      <Stack spacing={0.5} sx={{ mt: 0.75 }}>
                        {(isEn ? guide.tips : guide.tipsHi).map((tip, idx) => (
                          <Stack key={idx} direction="row" spacing={0.75} alignItems="flex-start">
                            <Typography sx={{ color: guide.color, fontSize: '0.7rem', lineHeight: 1.6 }}>⚡</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', lineHeight: 1.5, fontStyle: 'italic' }}>
                              {tip}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Box>
                  )}
                </CardContent>
              </Card>
            );
            })}
          </Stack>
        </Box>
      )}
    </Box>
  );
}
