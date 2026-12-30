import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-700.css'
import {
  Alert, AppBar, Box, Button, Checkbox, Chip, Container, CssBaseline, Dialog, DialogActions, DialogContent, DialogContentText,
  DialogTitle, FormControlLabel, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField,
  Toolbar, Typography,
} from '@mui/material'
import { createRoot } from 'react-dom/client'
import { allStatuses, columns, statuses, useOrders, yen } from './useOrders'

const chip = { 未対応: 'error', 対応中: 'primary', 完了: 'success' } as const

function App() {
  const o = useOrders()
  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" component="span">受注管理</Typography>
          <Typography variant="body2" component="span">店長 ミケ</Typography>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 3, display: 'grid', gap: 2, gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="h1">受注一覧</Typography>
          <Button variant="contained" onClick={() => o.setDialogOpen(true)}>新規登録</Button>
        </Box>
        {o.message && <Alert severity="success">{o.message}</Alert>}
        <Paper
          key={o.filterKey} component="form" onSubmit={o.search}
          sx={{ p: 2, display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' } }}
        >
          <TextField id="keyword" name="keyword" label="取引先・受注番号" sx={{ flex: { sm: 1 } }} />
          <TextField id="status" name="status" label="状態" select defaultValue={allStatuses} sx={{ width: { sm: 160 } }}>
            {[allStatuses, ...statuses].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained">検索</Button>
            <Button type="button" variant="outlined" onClick={o.clear}>クリア</Button>
          </Box>
        </Paper>
        <Typography variant="body2" color="textSecondary">{o.rows.length}件</Typography>
        <TableContainer component={Paper}>
          <Table sx={{ whiteSpace: 'nowrap' }}>
            <TableHead>
              <TableRow>
                {columns.map((c) => <TableCell key={c} align={c === '金額' ? 'right' : 'left'}>{c}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {o.rows.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{r.id}</TableCell>
                  <TableCell>{r.customer}{r.urgent && <Chip label="至急" size="small" color="warning" sx={{ ml: 1 }} />}</TableCell>
                  <TableCell>{r.date}</TableCell>
                  <TableCell align="right">{yen(r.amount)}</TableCell>
                  <TableCell><Chip label={r.status} size="small" color={chip[r.status]} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
      <Dialog open={o.dialogOpen} onClose={() => o.setDialogOpen(false)} fullWidth maxWidth="sm" aria-labelledby="dialog-title">
        <form onSubmit={o.register} noValidate>
          <DialogTitle id="dialog-title">受注の新規登録</DialogTitle>
          <DialogContent>
            <DialogContentText>取引先は必ず入力してください。</DialogContentText>
            <TextField id="customer" name="customer" label="取引先" fullWidth margin="normal" error={!!o.error} helperText={o.error} />
            <TextField id="date" name="date" label="受注日" type="date" defaultValue="2026-12-30" fullWidth margin="normal" />
            <TextField id="amount" name="amount" label="金額（円）" type="number" defaultValue={10000} fullWidth margin="normal" />
            <FormControlLabel control={<Checkbox name="urgent" />} label="至急" />
          </DialogContent>
          <DialogActions>
            <Button type="button" onClick={() => o.setDialogOpen(false)}>キャンセル</Button>
            <Button type="submit" variant="contained">登録</Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
