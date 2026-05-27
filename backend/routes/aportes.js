const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Aporte = mongoose.model('aportes');
const Ativo = mongoose.model('ativos');
const Moeda = mongoose.model('moedas');

// aportes Index
router.get('/', (req, res) => {
  Aporte.find({})
    .populate('aportes ativo', 'name ticker type')
    .then(aportes => {
      if (!aportes) {
        res.statusCode = 204;
        return res.send([]);
      }
      res.statusCode = 200;
      res.send({ aportes })
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Show Single Aporte
router.get('/:id', (req, res) => {
  Aporte.findOne({
    _id: req.params.id
  })
    .populate('aporte ativo', 'name ticker type')
    .then(aporte => {
      if (!aporte) {
        res.statusCode = 204;
        return res.send({});
      }
      res.statusCode = 200;
      res.send({
        data: aporte,
      })
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Process Add Aporte
router.post('/', async (req, res) => {
  const body = req.body;
  const newAporte = {
    aporteId: body.aporteId,
    quantidade: parseFloat(body.quantidade),
    valorOperacao: parseFloat(body.valorOperacao),
    moedaUtilizada: body.moedaUtilizada,
    type: body.type,
    data: body.data,
    ativo: body.ativo
  }

  try {
    // Settando valor da operação em Reais
    if (newAporte.moedaUtilizada == "R$") {
      newAporte.valorOperacaoReais = newAporte.valorOperacao;
    } else {
      const moeda = await Moeda.findOne({ symbol: newAporte.moedaUtilizada });
      if (!moeda) {
        return res.status(204).send({ message: "Moeda utilizada não está cadastrada" });
      }
      newAporte.valorOperacaoReais = parseFloat((newAporte.valorOperacao * moeda.cotacaoAtual.compra).toFixed(2));
    }

    // Check if Ativo exists
    const ativo = await Ativo.findOne({ _id: newAporte.ativo });
    if (!ativo) {
      return res.status(204).send({ message: `Ativo não encontrado` });
    }

    // Validate sell quantity before saving
    if (newAporte.type.name !== 'Compra' && newAporte.quantidade > ativo.qtdeCotas) {
      return res.status(409).send({ message: `A quantidade de cotas dessa operação é superior a quantidade de cotas adquiridas desse ativo` });
    }

    // Create Aporte
    const aporte = await new Aporte(newAporte).save();

    // Update Ativo data
    ativo.aportes.push(aporte.id);
    if (newAporte.type.name == 'Compra') {
      ativo.qtdeCotas = ativo.qtdeCotas + newAporte.quantidade;
      ativo.total = ativo.total + newAporte.valorOperacaoReais;
    } else {
      ativo.qtdeCotas = ativo.qtdeCotas - newAporte.quantidade;
      ativo.total = ativo.total - newAporte.valorOperacaoReais;
    }
    await ativo.save();

    res.status(200).send(aporte);
  } catch(err) {
    console.log(err);
    res.status(500).json({ error: err });
  }
});

// Delete Aporte
router.delete('/:id', (req, res) => {
  Aporte.remove({ _id: req.params.id })
    .then(() => {
      res.statusCode = 204;
      res.send({message: `Aporte with id: ${req.params.id} deleted successfully `})
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});


module.exports = router;