import {
  Alert, AppBar, Box, Button, Card, CardActions, CardContent, Chip, Container, CssBaseline, Paper, Table, TableBody, TableCell,
  TableContainer, TableRow, TextField, Toolbar, Typography,
} from '@mui/material'
import type { Kit } from './types'

const stack = (gap: number) => ({ display: 'grid', gap, gridTemplateColumns: 'minmax(0, 1fr)' })

export const kit: Kit = {
  Page: ({ brand, links, right, children }) => (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Container>
          <Toolbar disableGutters sx={{ flexWrap: 'wrap', columnGap: 1, py: 1 }}>
            <Typography variant="h6" component="span" sx={{ mr: 'auto' }}>{brand}</Typography>
            {links?.map((l) => <Button key={l.href} color="inherit" href={l.href}>{l.label}</Button>)}
            {right}
          </Toolbar>
        </Container>
      </AppBar>
      <Container component="main" sx={{ ...stack(5), pt: 3, pb: 6 }}>{children}</Container>
    </>
  ),
  Hero: ({ title, text, art, action }) => (
    <Paper sx={{ p: { xs: 3, sm: 5 }, display: 'grid', gap: 3, alignItems: 'center', gridTemplateColumns: { sm: '1fr 16rem' } }}>
      <Box sx={{ ...stack(2), justifyItems: 'start' }}>
        <Typography variant="h4" component="h1">{title}</Typography>
        <Typography color="textSecondary">{text}</Typography>
        {action}
      </Box>
      <Box sx={{ width: { xs: 208, sm: '100%' }, mx: 'auto' }}>{art}</Box>
    </Paper>
  ),
  Section: ({ id, title, children }) => (
    <Box component="section" id={id} sx={stack(2)}>
      <Typography variant="h5" component="h2">{title}</Typography>
      {children}
    </Box>
  ),
  Grid: ({ columns, children }) => (
    <Box sx={{ display: 'grid', gap: 2, alignItems: 'start', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${columns}, minmax(0, 1fr))` } }}>
      {children}
    </Box>
  ),
  Card: ({ title, media, children, footer }) => (
    <Card>
      {media && <Box sx={{ bgcolor: 'grey.100' }}>{media}</Box>}
      <CardContent sx={stack(1.5)}>
        <Typography variant="h6" component="h3">{title}</Typography>
        {children}
      </CardContent>
      {footer && <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>{footer}</CardActions>}
    </Card>
  ),
  Row: ({ between, children }) => (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, justifyContent: between ? 'space-between' : undefined }}>{children}</Box>
  ),
  Text: ({ muted, strong, children }) => (
    <Typography variant={strong ? 'h6' : muted ? 'body2' : 'body1'} component="p" color={muted ? 'textSecondary' : undefined}>{children}</Typography>
  ),
  Button: ({ type = 'button', secondary, small, label, onClick, children }) => (
    <Button type={type} variant={secondary ? 'outlined' : 'contained'} size={small ? 'small' : 'medium'} aria-label={label} onClick={onClick}>{children}</Button>
  ),
  LinkButton: ({ href, children }) => <Button variant="contained" href={href}>{children}</Button>,
  Badge: ({ children }) => <Chip label={children} size="small" />,
  Choice: ({ label, options, value, onChange }) => (
    <Box role="group" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {options.map((o) => (
        <Chip key={o} component="button" label={o} color={o === value ? 'primary' : 'default'} variant={o === value ? 'filled' : 'outlined'} aria-pressed={o === value} onClick={() => onChange(o)} />
      ))}
    </Box>
  ),
  Form: ({ onSubmit, children }) => <Box component="form" onSubmit={onSubmit} noValidate sx={{ ...stack(2), justifyItems: 'start' }}>{children}</Box>,
  Field: ({ name, label, error, multiline }) => (
    <TextField id={name} name={name} label={label} error={!!error} helperText={error} multiline={multiline} minRows={multiline ? 3 : undefined} fullWidth />
  ),
  Notice: ({ children }) => <Alert severity="success">{children}</Alert>,
  Rows: ({ rows }) => (
    <TableContainer component={Paper}>
      <Table>
        <TableBody>
          {rows.map(([k, v]) => (
            <TableRow key={k}><TableCell component="th" scope="row">{k}</TableCell><TableCell>{v}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  ),
}
