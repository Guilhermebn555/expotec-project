'use client'

import React, { useState, useRef, ChangeEvent, KeyboardEvent, use, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  Snackbar,
} from '@mui/material';
import { useRouter } from 'next/navigation';

const PIN_LENGTH = 6; 
const PIN_INDICES = Array.from({ length: PIN_LENGTH }, (_, i) => i);
const CORRECT_PIN = 'FORTEC'; 

const PinVerificationScreen: React.FC = ({}) => {
  const router = useRouter();
  const [pin, setPin] = useState<string[]>(new Array(PIN_LENGTH).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>(new Array(PIN_LENGTH).fill(null));

  useEffect(() => {
    const response = fetch('/api/verificar-logado', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    response.then(async (res) => {
      if (res.ok) {
        router.push('/ai');
      }
    });
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const value = e.target.value;
    const newChar = value.length > 0 ? value[value.length - 1].toUpperCase() : '';

    if (!newChar.match(/^[a-zA-Z0-9]$/) && newChar !== '') {
        setError("É preciso que o formato corresponda ao exigido."); 
        return;
    }

    const newPin = [...pin];
    newPin[index] = newChar;
    setPin(newPin);
    setError(null); 

    if (newChar !== '' && index < PIN_LENGTH - 1) {
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 0);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    if (e.key === 'Backspace') {
        if (pin[index] === '' && index > 0) {
            e.preventDefault(); 
            const newPin = [...pin];
            newPin[index - 1] = ''; 
            setPin(newPin);
            
            inputRefs.current[index - 1]?.focus();
            return;
        }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch('/api/verificar-codigo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enteredPin: pin.join('') }),
    });

    if (response.ok) {
      router.push('/ai'); 
    } else {
      const data = await response.json();
      setError(data.message || 'Código incorreto. Tente novamente.');
    }
    // setIsLoading(true);

    // const enteredPin = pin.join('');

    // setTimeout(() => {
    //     setIsLoading(false);
    //     if (enteredPin === CORRECT_PIN) {
    //         onPinSuccess(); 
    //     } else {
    //         setError('O código está incorreto. Tente novamente.');
    //         setPin(new Array(PIN_LENGTH).fill(''));
    //         inputRefs.current[0]?.focus();
    //     }
    // }, 500);
  };

  const isPinComplete = pin.every(digit => digit !== '');

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          p: 4, 
          borderRadius: 2, 
          backgroundColor: '#fff', 
        }}
      >
        <Typography 
            component="h1" 
            variant="h5" 
            gutterBottom 
            sx={{ color: 'grey.500', fontWeight: 'light' }}
        >
          Verificação de Código
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
          Insira o código de {PIN_LENGTH} caracteres para avançar.
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 1.5, 
              mb: 2,
            }}
          >
            {PIN_INDICES.map((index) => (
              <TextField
                key={index}
                inputRef={(el) => (inputRefs.current[index] = el)}
                value={pin[index]}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index)}
                variant="outlined"
                type="text" 
                inputProps={{
                  maxLength: 1,
                  style: { 
                    textAlign: 'center', 
                    fontSize: '1.25rem', 
                    fontWeight: 600,
                    padding: '12px 0', 
                    textTransform: 'uppercase',
                  }, 
                  pattern: '[a-zA-Z0-9]*',
                }}
                sx={{
                  width: '100%', 
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1, 
                    transition: 'border-color 150ms ease-out, box-shadow 150ms ease-out',
                    '&.Mui-focused fieldset': {
                      borderColor: 'primary.main', 
                      borderWidth: '1px', 
                      boxShadow: (theme) => `0 0 0 1px ${theme.palette.primary.main}`, 
                    },
                    '& fieldset': {
                      borderColor: 'grey.400', 
                    },
                    '&.Mui-error fieldset': {
                      boxShadow: (theme) => `0 0 0 1px ${theme.palette.error.main}`,
                    },
                  },
                }}
                error={!!error}
              />
            ))}
          </Box>

          {error && (
            <Alert 
                severity="warning" 
                sx={{ 
                    position: 'absolute', 
                    top: '55%', 
                    left: '50%', 
                    transform: 'translate(-50%, 0)',
                    zIndex: 10,
                    boxShadow: 6,
                    maxWidth: 350,
                }}
            >
                {error}
            </Alert>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ 
                mt: 3, 
                mb: 2,
                backgroundColor: 'primary.main',
                fontWeight: 'bold',
                padding: '12px',
            }}
            disabled={!isPinComplete || isLoading}
          >
            {isLoading ? 'VERIFICANDO...' : 'AVANÇAR'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default PinVerificationScreen;