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
        const filter = {houseId: houseId};

        const items = await collection.find(filter).toArray();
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

router.put('/:id', authMiddleware, async (req, res) => {
    try{
        const {id} = req.params;
        
        if(!id) return res.status(400).json({error: 'Missing id parameter'});
        if(!ObjectId.isValid(id)) return res.status(400).json({error: 'InvalidId'});
        
        const {text, completed} = req.body || {};
        if(text && typeof text !== 'string') return res.status(400).json({error: 'Invalid or missing text'});
        if(completed !== undefined && completed !== 0 && completed !== 1) return res.status(400).json({error: 'Invalid or missing completed value'});
        
        const col = await getCollection('tasks');
        const filter = {_id: new ObjectId(id)};
        const update = {
            $set: {
                text: text,
                completed: completed
            }
        };
        
        const result = await col.findOneAndUpdate(filter, update, { returnDocument: 'after' });
        if(!result) return res.status(404).json({error: 'Not found or not authorized'});

        const updated = normalizeTask(result);
        return res.json({success: true, task: updated});
    } catch(err){
        console.error('Error updating task in MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to update task' });
    } finally{}
})

router.delete('/:id', authMiddleware, async (req, res) => {
    try{
        const {id} = req.params;
        if(!id) return res.status(400).json({error: 'Missing id parameter'});
        if(!ObjectId.isValid(id)) return res.status(400).json({error: 'Invalid id'});

        const col = await getCollection('tasks');
        const filter = {_id: new ObjectId(id)};

        const result = await col.findOneAndDelete(filter);
        if(!result) return res.status(404).json({error: 'Not found or not authorized'});

        const deleted = normalizeTask(result);
        return res.json({success: true, deleted});
    } catch(err){
        console.error('Error deleting task in MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to delete task' });
    } finally{

    }
})

router.delete('/completed/:houseId', authMiddleware, async (req, res) => {
    try{
        const {houseId} = req.params;
        if(!houseId) return res.status(400).json({error: 'Missing houseId parameter'});
        if(!ObjectId.isValid(houseId)) return res.status(400).json({error: 'Invalid houseId'});

        const col = await getCollection('tasks');
        const filter = {houseId: new ObjectId(houseId), completed: 1};

        const result = await col.deleteMany(filter);
        if(!result) return res.status(404).json({error: 'Not found or not authorized'});

        return res.json({success: true, deleted: result.deletedCount});
    } catch(err){
        console.error('Error deleting completed tasks in MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to delete completed tasks' });
    } finally{}
})

module.exports = router;