const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');
const { error } = require('node:console');
const { ObjectId, ReturnDocument } = require('mongodb');

//TODO
function authMiddleware(req, res, next){
    next();
}

function normalizeHouse(house){
    if(!house) return house;
    const normalized = {...house};

    if(normalized._id && typeof normalized._id !== 'string') normalized._id = normalized._id.toString();
    
    return normalized;
}

router.get('/', authMiddleware, async (req, res) => {
    try{
        const collection = await getCollection('houses')
        const items = await collection.find({deleted: 0}).toArray();
        res.json(items);
    } catch (err){
        console.error('Error fetching houses from MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to fetch houses' });
    }
});

router.post('/', authMiddleware, async (req, res) => {
    try{
        const {houseName, deleted} = req.body || {};
        if(!houseName || typeof houseName !== 'string') return res.status(400).json({error: 'Invalid o missing concept'});

        const collection = await getCollection('houses');
        const house = {
            houseName: houseName,
            deleted: deleted
        };

        const result = await collection.insertOne(house);
        const created = normalizeHouse({...house, _id: result.insertedId, id: result.insertedId});
        return res.status(201).json({success: true, house: created});
    } catch(err){
        console.log('Error posting houses to MongoDB:', err && err.message);
        return res.status(500).json({error: 'Failed to post house'});
    }
});

router.put('/:id', authMiddleware, async (req, res) => {
    try{
        const {id} = req.params;
        if(!id) return res.status(400).json({error: 'Missing id parameter'});
        if(!ObjectId.isValid(id)) return res.status(400).json({error: 'InvalidId'});

        const {houseName} = req.body || {};
        if(!houseName || typeof houseName !== 'string') return res.status(400).json({error: 'Invalid or missing house name'});

        const col = await getCollection('houses');
        const filter = {_id: new ObjectId(id)};
        const update = {
            $set:{
                houseName: houseName
            }            
        };

        const result = await col.findOneAndUpdate(filter, update, { returnDocument: 'after'});
        if(!result) return res.status(404).json({error: 'Not found or not authorized'});

        const updated = normalizeHouse(result);
        return res.json({success: true, house: updated});
    } catch(err){
        console.error('Error updating house:', err && err.message);
        return res.status(500).json({error: 'Failed to update house'});
    } finally{

    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try{
        const {id} = req.params;
        if(!id) return res.status(400).json({error: 'Missing id parameter'});
        if(!ObjectId.isValid(id)) return res.status(400).json({error: 'Invalid id'});

        const col = await getCollection('houses');
        const filter = {_id: new ObjectId(id)};

        const update = {
            $set: {
                deleted: 1
            }
        };

        const result = await col.findOneAndUpdate(filter, update, { returnDocument: 'after'});
        if(!result) return res.status(404).json({error: 'Not found or not authorized'});

        const deleted = normalizeHouse(result);
        return res.json({success: true, deleted});
    } catch(err){
        console.error('Error deleting house:', err && err.message);
        return res.status(500).json({error: 'Failed to delete expense'});
    } finally{

    }
});

module.exports = router;