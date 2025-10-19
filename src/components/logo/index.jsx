import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { Link } from 'react-router-dom';

// Import both SVGs
import logoDark from '../../assets/logo.png';
import logoLight from '../../assets/logo_white.svg';

export default function LogoSection() {
  const theme = useTheme();

  // Decide which logo to show
  const logo = theme.palette.mode === 'dark' ? logoLight : logoDark;

  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: 'flex',
        alignItems: 'center',
        textDecoration: 'none',
        width: 80
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="Logo"
        sx={{
          width: '100%',
          height: 'auto',
          transition: 'all 0.3s ease-in-out'
        }}
      />
    </Box>
  );
}
