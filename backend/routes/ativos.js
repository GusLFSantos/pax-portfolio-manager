const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Ativo = mongoose.model('ativos');

// Ativos Index
router.get('/', (req, res) => {
  Ativo.find({})
    .populate('ativos aportes', 'quantidade moedaUtilizada valorOperacao type data')
    .then(ativos => {
      if (!ativos) {
        res.statusCode = 204;
        return res.send([]);
      }
      res.statusCode = 200;
      res.send(ativos)
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Show Single Ativo
router.get('/:ticker', (req, res) => {
  Ativo.findOne({
    ticker: req.params.ticker
  })
    .populate('ativo aportes', 'quantidade moedaUtilizada valorOperacao type data')
    .then(ativo => {
      if (!ativo) {
        res.statusCode = 204;
        return res.send({});
      }
      res.statusCode = 200;
      res.send(ativo)
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Process Add Ativo
router.post('/', (req, res) => {
  const body = req.body;
  const newAtivo = {
    ativoId: body.ativoId,
    name: body.name,
    ticker: body.ticker,
    type: body.type,
    image: body.image,
    total: body.total,
    porcentagemPatrimonio: body.porcentagemPatrimonio,
    cotacaoAtual: body.cotacaoAtual,
    aportes: body.aportes,
    qtdeCotas: body.qtdeCotas,
  }

  Ativo.findOne({ ticker: newAtivo.ticker })
    .populate('ativo')
    .then(ativo => {
      // Validade if Ativo already exists
      if (ativo) {
        res.statusCode = 409;
        return res.send({message: `Ativo ja existe`});
      }
      // Create Ativo
      new Ativo(newAtivo)
        .save()
        .then(ativo => {
          res.statusCode = 200;
          res.send(ativo);
        });
      })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Update Ativo
router.patch("/:ticker", (req, res) => {
  const ticker = req.params.ticker;
  const updateOps = {};
  
  for (const [key, value] of Object.entries(req.body)) {
    updateOps[key] = value;
  }

  Ativo.update({ ticker: ticker }, { $set: updateOps })
    .exec()
    .then(result => {
      res.status(200).json({ message: `Ativo ${ticker} updated` })
      return res.send();
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: err });
    });
});

// Delete Ativo
router.delete('/:id', (req, res) => {
  Ativo.remove({ _id: req.params.id })
    .then(() => {
      res.statusCode = 204;
      res.send({message: `Ativo with id: ${req.params.id} deleted successfully `})
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: err });
    });
});


module.exports = router;