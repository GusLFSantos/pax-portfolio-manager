import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api'

export const fetchConsolidado = createAsyncThunk('graficos/fetch', async () => {
  const { data } = await api.get('/consolidado')
  return data
})

const graficosSlice = createSlice({
  name: 'graficos',
  initialState: { data: null, status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchConsolidado.pending, state => { state.status = 'loading' })
      .addCase(fetchConsolidado.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })
      .addCase(fetchConsolidado.rejected, state => { state.status = 'failed' })
  },
})

export default graficosSlice.reducer
