'use client'

import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  temperature: number
  setTemperature: (value: number) => void
}


const MAX = 100;
const MIN = 5;

export default function SettingsModal({ isOpen, onClose, temperature, setTemperature }: SettingsModalProps) {
  return (
    <div 
      className={`modal-overlay ${isOpen ? 'visible' : ''}`} 
      id="settings-modal-overlay" 
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Configurações</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" id="settings-modal-body">
            <div id='temperature-settings'>
                <p>Criatividade das Respostas</p>
                <Box sx={{ width: '90%', margin: 'auto' }}>
                    <Slider
                        step={5}
                        valueLabelDisplay="auto"
                        min={MIN}
                        max={MAX}
                        marks
                        value={temperature}
                        onChange={(_, value) => setTemperature(typeof value === 'number' ? value : 50)}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography
                        variant="body2"
                        sx={{ cursor: 'pointer' }}
                        >
                        Mais Preciso <b>{MIN}%</b>
                        </Typography>
                        <Typography
                        variant="body2"
                        sx={{ cursor: 'pointer' }}
                        >
                        <b>{MAX}%</b> Mais Criativo
                        </Typography>
                    </Box>
                </Box>
            </div>
        </div>
      </div>
    </div>
  )
}
