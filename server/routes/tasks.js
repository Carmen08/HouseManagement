const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');
const { error } = require('node:console');
const { ObjectId, ReturnDocument } = require('mongodb');

//TODO
function authMiddleware(req, res, next){
    next();
}

router.get('/:houseId', authMiddleware, async (req, res) => {
    try{
        const houseId = new ObjectId(req.params.houseId);
        const collection = await getCollection('tasks');
        const items = await collection.find({completed: 0, houseId: houseId}).toArray();
        res.json(items);
    } catch(err){
        console.error('Error fetching tasks from MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to fetch tasks' });
    }
})

module.exports = router;