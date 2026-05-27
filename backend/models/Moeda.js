const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Create Shema
const MoedaSchema = new Schema({
  moedaId: {
    type: String
  },
  name: {
    type: String,
    required: true
  },
  symbol: {
    type: String,
    required: true
  },
  cotacaoAtual: {
    type: Object,
    required: true
  }
},
{ usePushEach: true });

// Create collection and add schema
mongoose.model('moedas', MoedaSchema);