const asyncHandler = require('express-async-handler')

const  getGoals = asyncHandler( async (req,res)=>{
    res.status(200).json({
        message : 'Get goals'
    })
})
const  setGoals = asyncHandler( async (req,res)=>{

    if(!req.body.text){
        res.status(400)
        throw new Error(`Please add a text field`)
    }
    res.status(200).json({
        message : 'Create goals'
    })
})
const  updateGoals = asyncHandler( async (req,res)=>{
    res.status(200).json({
        message : `update goals ${req.params.id}`
    })
})
const  deletGoals = asyncHandler( async (req,res)=>{
    res.status(200).json({
        message : `delete goal ${req.params.id}`
    })
}
)
module.exports = {
    getGoals,
    setGoals,
    updateGoals,
    deletGoals,
}