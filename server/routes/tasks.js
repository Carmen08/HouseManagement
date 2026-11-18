const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');
const { error } = require('node:console');
const { ObjectId, ReturnDocument } = require('mongodb');

//TODO
function authMiddleware(req, res, next){
    next();
}

function normalizeTask(task){
    if(!task) return task; 
    const normalized = {...task};

    if(normalized._id && typeof normalized._id !== 'string') normalized._id = normalized._id.toString();
    return normalized;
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

router.post('/', authMiddleware, async (req, res) => {
    try{
        const {houseId, text, completed} = req.body || {};
        if(!houseId || !ObjectId.isValid(houseId)) return res.status(400).json({error: 'Invalid or missing houseId'});
        if(!text || typeof text !== 'string') return res.status(400).json({error: 'Invalid or missing text'});
        if(completed !== 0 && completed !== 1) return res.status(400).json({error: 'Invalid completed value'});

        const collection = await getCollection('tasks');
        const task = {
            houseId: new ObjectId(houseId),
            text: text,
            completed: completed
        };
        const result = await collection.insertOne(task);
        const normalizedTask = normalizeTask({...task, _id: result.insertedId});
        return res.status(201).json({success: true, task: normalizedTask});
    } catch(err){
        console.error('Error posting tasks to MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to post task' });
    } finally{}
})

module.exports = router;