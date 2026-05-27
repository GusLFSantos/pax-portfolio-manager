const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Create Shema
const AporteSchema = new Schema({
  aporteId: {
    type: String
  },
  quantidade: {
    type: Number,
    required: true
  },
  type: {
    //compra ou venda
    type: Object
  },
  valorOperacao: {
    type: Number,
    required: true
  },
  moedaUtilizada: {
    // moeda symbol: "US$"
    type: String,
    default: "R$"
  },
  valorOperacaoReais: {
    type: Number,
  },
  data: {
    type: Date,
    default: Date.now
  },
  ativo: {
    type: Schema.Types.ObjectId,
    ref: 'ativos',
    required: true
  }
},
{ usePushEach: true });

// Create collection and add schema
mongoose.model('aportes', AporteSchema);