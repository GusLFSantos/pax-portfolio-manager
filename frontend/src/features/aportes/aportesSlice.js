import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api'

export const fetchAportes = createAsyncThunk('aportes/fetch', async () => {
  const { data } = await api.get('/aportes')
  return data.aportes
})

export const createAporte = createAsyncThunk('aportes/create', async (payload) => {
  const { data } = await api.post('/aportes', payload)
  return data
})

const aportesSlice = createSlice({
  name: 'aportes',
  initialState: { list: [], status: 'idle', createStatus: 'idle' },
  reducers: {
    resetCreateStatus: state => { state.createStatus = 'idle' },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAportes.pending, state => { state.status = 'loading' })
      .addCase(fetchAportes.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload || []
      })
      .addCase(fetchAportes.rejected, state => { state.status = 'failed' })
      .addCase(createAporte.pending, state => { state.createStatus = 'loading' })
      .addCase(createAporte.fulfilled, state => { state.createStatus = 'succeeded' })
      .addCase(createAporte.rejected, state => { state.createStatus = 'failed' })
  },
})

export const { resetCreateStatus } = aportesSlice.actions
export default aportesSlice.reducer
