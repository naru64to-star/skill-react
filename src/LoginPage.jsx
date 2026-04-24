import { useState } from 'react'
import styled from '@emotion/styled'
import {
  Box, Button, TextField,
  Typography, Alert, IconButton,
  InputAdornment,
} from '@mui/material'
import { Visibility, VisibilityOff } from '@mui/icons-material'

// ── Styled Components ────────────────────────────────

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ece9ff 0%, #f5f5f5 100%);
  `

const Card = styled.div`
  background: white;
  border-radius: 16px;
  padding: 40px 36px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 8px 32px rgba(108, 99, 255, 0.12);
`

// ── Component ────────────────────────────────────────

function LoginPage() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState(false)
  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!email || !password) {
      setError('Please fill in both fields.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSuccess(true)
  }
  return (
    <PageWrapper>
      <Card>

        {/* Header */}
        <Typography variant="h5" sx={{ mb: 0.5 }}>
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Sign in to continue
        </Typography>

        {/* Alerts */}
        {error   && <Alert severity="error"   sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>Logged in successfully!</Alert>}

        {/* Form */}
                <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            fullWidth
          />

          <TextField
            label="Password"
            type={showPass ? 'text' : 'password'}
            value={password}
  onChange={e => setPassword(e.target.value)}
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(p => !p)} edge="end">
                    {showPass ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            sx={{ mt: 1, py: 1.5 }}
          >
           Sign In
          </Button>
        </Box>

      </Card>
    </PageWrapper>
  )
}

export default LoginPage