const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Create Shema
const AtivoSchema = new Schema({
  ativoId: {
    type: String
  },
  name: {
    type: String,
    required: true
  },
  ticker: {
    type: String,
    required: true
  },
  type: {
    type: Object,
    required: true
  },
  image: {
    type: String
  }, 
  total: {
    type: Number,
    default: 0
  }, 
  porcentagemPatrimonio: {
    type: Number,
    default: 0
  }, 
  cotacaoAtual: {
    type: Number,
    default: 0
  }, 
  aportes: [{
    type: Schema.Types.ObjectId,
    ref: 'aportes'
  }],
  qtdeCotas: {
    type: Number,
    default: 0
  }
},
{ usePushEach: true });

// Create collection and add schema
mongoose.model('ativos', AtivoSchema);