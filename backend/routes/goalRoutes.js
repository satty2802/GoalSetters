const express = require('express')

const {getGoals ,setGoals ,updateGoals ,deletGoals} = require('../controllers/goalController')

const router = express.Router()

router.route('/').get(getGoals).post(setGoals)
router.route('/:id').put(getGoals).delete(setGoals)



module.exports = router