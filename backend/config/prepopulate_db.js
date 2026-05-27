const mongoose = require('mongoose');
const Ativo = mongoose.model('ativos');
const Aporte = mongoose.model('aportes');
const Moeda = mongoose.model('moedas');
const ativosData = require('./ativos.json');
const aportesData = require('./aportes.json');
const moedasData = require('./moedas.json');

const execute = async () => {
  try {
    // Drop existing data sequentially before inserting
    await Ativo.remove({});
    console.log('Ativos collection dropped');
    await Aporte.remove({});
    console.log('Aportes collection dropped');
    await Moeda.remove({});
    console.log('Moedas collection dropped');

    // Insert ativos
    console.log('Populating Ativos...');
    for (const ativo of ativosData) {
      await new Ativo({ ...ativo, _id: mongoose.Types.ObjectId(ativo.id) }).save();
      console.log(`  Ativo created: ${ativo.ticker}`);
    }

    // Insert aportes
    console.log('Populating Aportes...');
    for (const aporte of aportesData) {
      await new Aporte({ ...aporte, _id: mongoose.Types.ObjectId(aporte.id) }).save();
      console.log(`  Aporte created: ${aporte.id}`);
    }

    // Insert moedas
    console.log('Populating Moedas...');
    for (const moeda of moedasData) {
      await new Moeda({ ...moeda, _id: mongoose.Types.ObjectId(moeda.id) }).save();
      console.log(`  Moeda created: ${moeda.symbol}`);
    }

    console.log('DB populated successfully');
  } catch (err) {
    console.error('prepopulate_db error:', err.message);
  }
};

module.exports = { execute };
