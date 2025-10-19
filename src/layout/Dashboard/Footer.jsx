// material-ui
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// project-import

// ==============================|| MAIN LAYOUT - FOOTER ||============================== //

export default function Footer() {
  return (
    <Stack direction={{ sm: 'row' }} sx={{ gap: 1, justifyContent: 'center', alignItems: 'center', pt: 3, mt: 'auto' }}>
      <Typography variant="caption">© 2025, Alsayaarat Admin.</Typography>
    </Stack>
  );
}
