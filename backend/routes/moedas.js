const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Moeda = mongoose.model('moedas');

// Moedas Index
router.get('/', (req, res) => {
  Moeda.find({})
    .populate('moedas')
    .then(moedas => {
      if (!moedas) {
        res.statusCode = 204;
        return res.send([]);
      }
      res.statusCode = 200;
      res.send(moedas)
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Show Single Moeda
router.get('/:symbol', (req, res) => {
  Moeda.findOne({
    symbol: req.params.symbol
  })
    .populate('moeda')
    .then(moeda => {
      if (!moeda) {
        res.statusCode = 204;
        return res.send({});
      }
      res.statusCode = 200;
      res.send(moeda)
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Process Add Moeda
router.post('/', (req, res) => {
  const body = req.body;
  const newMoeda = {
    moedaId: body.moedaId,
    name: body.name,
    symbol: body.symbol,
    cotacaoAtual: body.cotacaoAtual
  }

  Moeda.findOne({ symbol: newMoeda.symbol })
    .populate('moeda')
    .then(moeda => {
      // Validade if Moeda already exists
      if (moeda) {
        res.statusCode = 409;
        return res.send({message: `Moeda ja existe`});
      }
      // Create Moeda
      new Moeda(newMoeda)
        .save()
        .then(moeda => {
          res.statusCode = 200;
          res.send(moeda);
        });
      })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});

// Update Moeda
router.patch("/:symbol", (req, res) => {
  const symbol = req.params.symbol;
  const updateOps = {};
  
  for (const [key, value] of Object.entries(req.body)) {
    updateOps[key] = value;
  }

  Moeda.update({ symbol: symbol }, { $set: updateOps })
    .exec()
    .then(result => {
      res.status(200).json({ message: `Moeda ${symbol} updated` })
      return res.send();
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: err });
    });
});

// Delete Moeda
router.delete('/:symbol', (req, res) => {
  Moeda.remove({ symbol: req.params.symbol })
    .then(() => {
      res.statusCode = 204;
      res.send({message: `Moeda ${req.params.symbol} deleted successfully `})
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: err });
    });
});


module.exports = router;