const express = require('express');
const router = express.Router();
const jobDao = require('../dao/job.dao');

router.get('/', jobDao.getAll);
router.get('/:id', jobDao.getById);
router.post('/', jobDao.create);

module.exports = router;
