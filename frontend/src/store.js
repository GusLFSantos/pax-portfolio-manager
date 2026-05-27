import { configureStore } from '@reduxjs/toolkit'
import ativosReducer from './features/ativos/ativosSlice'
import aportesReducer from './features/aportes/aportesSlice'
import graficosReducer from './features/graficos/graficosSlice'

export default configureStore({
  reducer: {
    ativos: ativosReducer,
    aportes: aportesReducer,
    graficos: graficosReducer,
  },
})
