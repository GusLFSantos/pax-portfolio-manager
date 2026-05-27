const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Ativo = mongoose.model('ativos');

// Ativos Index
router.get('/', (req, res) => {
  let report = new Object();
  let categoriesSubtotal = new Object();

  function sumCategoryTotal(ativo, index, arr) {
    if (ativo.type.name in categoriesSubtotal){
        categoriesSubtotal[ativo.type.name]['subtotal'] += ativo.total;
        categoriesSubtotal[ativo.type.name]['subtotal'] = parseFloat((categoriesSubtotal[ativo.type.name]['subtotal']).toFixed(2));
    } else {
        console.log(`Tipo de ativo: ${ativo.type.name}`)
        categoriesSubtotal[ativo.type.name] = new Object();
        categoriesSubtotal[ativo.type.name]['subtotal'] = ativo.total;
        categoriesSubtotal[ativo.type.name]['subtotal'] = parseFloat((categoriesSubtotal[ativo.type.name]['subtotal']).toFixed(2));
    }
  }

  Ativo.find({})
    .populate('ativos')
    .then(ativos => {
      if (!ativos) {
        res.statusCode = 204;
        return res.send(report);
      }

      // Calcular quanto está aplicado em cada categoria
      ativos.forEach(sumCategoryTotal)

      // Calcular patrimonio total
      report['patrimonio_total'] = Object.keys(categoriesSubtotal).reduce(function (previous, key) {
        return previous + categoriesSubtotal[key].subtotal;
      }, 0);
      
      // Calcular porcentagem de cada categoria frente ao patrimonio total
      Object.keys(categoriesSubtotal).map(function(key, index) {
        return categoriesSubtotal[key]['porcentagem'] = parseFloat(
          ((categoriesSubtotal[key].subtotal * 100) / report['patrimonio_total'])
          .toFixed(2)
        );
      })

      report['categorias'] = categoriesSubtotal;

      res.statusCode = 200;
      res.send(report)
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({
        error: err
      });
    });
});


module.exports = router;