import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api'

export const fetchAtivos = createAsyncThunk('ativos/fetch', async () => {
  const { data } = await api.get('/ativos')
  return data
})

const ativosSlice = createSlice({
  name: 'ativos',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchAtivos.pending, state => { state.status = 'loading' })
      .addCase(fetchAtivos.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchAtivos.rejected, state => { state.status = 'failed' })
  },
})

export default ativosSlice.reducer
