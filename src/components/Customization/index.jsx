import { useState, Suspense, lazy } from 'react';

// material-ui
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import Fab from '@mui/material/Fab';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project-imports
import IconButton from 'components/@extended/IconButton';
import MainCard from 'components/MainCard';
import SimpleBar from 'components/third-party/SimpleBar';
import { GRID_COMMON_SPACING, HEADER_HEIGHT } from 'config';

// icons
import { Add, Setting2 } from 'iconsax-reactjs';

// Lazy-load heavy components
const ThemeModeComponent = lazy(() => import('./ThemeMode'));
const ThemeContrast = lazy(() => import('./ThemeContrast'));
const ColorScheme = lazy(() => import('./ColorScheme'));
const MenuCaption = lazy(() => import('./MenuCaption'));
const ThemeLayout = lazy(() => import('./ThemeLayout'));
const ThemeMenuDirection = lazy(() => import('./ThemeMenuDirection'));
const ThemeWidth = lazy(() => import('./ThemeWidth'));
const ThemeFont = lazy(() => import('./ThemeFont'));

export default function Customization() {
  const [open, setOpen] = useState(false);
  const handleToggle = () => setOpen((prev) => !prev);

  const renderSection = (title, description, Component) => (
    <>
      <Grid size={12}>
        <Stack>
          <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
            {title}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        </Stack>
      </Grid>
      <Grid size={12}>
        <Suspense fallback={<Typography variant="caption">Loading...</Typography>}>{open && Component}</Suspense>
      </Grid>
      <Grid size={12}>
        <Divider />
      </Grid>
    </>
  );

  return (
    <>
      {/* Settings FAB */}
      <Fab
        component="div"
        onClick={handleToggle}
        size="large"
        variant="circular"
        sx={{
          borderRadius: 0,
          borderTopLeftRadius: '50%',
          borderBottomLeftRadius: '50%',
          borderTopRightRadius: '4px',
          borderBottomRightRadius: '4px',
          top: '14%',
          position: 'fixed',
          right: 0,
          zIndex: 1200,
          boxShadow: (theme) => theme.customShadows.z1,
          bgcolor: 'background.paper',
          border: '4px solid',
          borderColor: 'background.paper',
          borderRight: 'none',
          '&:hover': { bgcolor: 'primary.lighter' }
        }}
      >
        <IconButton onClick={handleToggle} aria-label="settings toggler" size="large" sx={{ p: 0, '& svg': { width: 28, height: 28 } }}>
          <Setting2 variant="Bulk" />
        </IconButton>
      </Fab>

      {/* Drawer */}
      <Drawer
        sx={{ zIndex: 2001 }}
        anchor="right"
        onClose={handleToggle}
        open={open}
        slotProps={{ paper: { sx: { width: 350, overflowY: 'hidden' } } }}
      >
        {open && (
          <MainCard content={false} border={false}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" p={2.5}>
              <Typography variant="h5">Settings</Typography>
              <IconButton color="error" sx={{ p: 0 }} onClick={handleToggle}>
                <Add size={28} style={{ transform: 'rotate(45deg)' }} />
              </IconButton>
            </Stack>

            <Box sx={{ height: 'calc(100vh - 76px)' }}>
              <SimpleBar>
                <Box sx={{ p: 3, height: `calc(100vh - ${HEADER_HEIGHT}px)` }}>
                  <Grid container spacing={GRID_COMMON_SPACING}>
                    {renderSection('Theme Mode', 'Choose light or dark mode', <ThemeModeComponent />)}

                    {renderSection('Theme Contrast', 'Choose theme contrast/shadow', <ThemeContrast />)}

                    {renderSection('Custom Theme', 'Choose your primary theme color', <ColorScheme />)}

                    {renderSection('Sidebar Caption', 'Hide your sidebar caption', <MenuCaption />)}

                    {renderSection('Theme Layout', 'Choose your layout', <ThemeLayout />)}

                    {renderSection('Menu Direction', 'Choose RTL or LTR theme direction', <ThemeMenuDirection />)}

                    {renderSection('Layout Width', 'Choose fluid or container layout', <ThemeWidth />)}

                    {renderSection('Font Family', 'Choose your font family', <ThemeFont />)}
                  </Grid>
                </Box>
              </SimpleBar>
            </Box>
          </MainCard>
        )}
      </Drawer>
    </>
  );
}
