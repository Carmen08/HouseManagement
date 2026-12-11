const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');
const { ObjectId } = require('mongodb');

//TODO
function authMiddleware(req, res, next){
    next();
}

router.get('/:houseId', authMiddleware, async (req, res) => {
    try{
        const houseId = new ObjectId(req.params.houseId);
        const collection = await getCollection('weeklyMenu');
        const filter = {houseId: houseId};

        const menu = await collection.findOne(filter);

        res.json(menu);
    } catch(err){
        console.error('Error fetching weekly menu from MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to fetch weekly menu' });
    }
})

router.post('/', authMiddleware, async (req, res) => {
    const {menu, houseId} = req.body || {};
    const filter = {houseId: new ObjectId(houseId)};

    try{       
        if(!menu) return res.status(400).json({error: 'Invalid or missing menu'});
        if(!houseId || !ObjectId.isValid(houseId)) return res.status(400).json({error: 'Invalid or missing houseId'});

        const collection = await getCollection('weeklyMenu');
        const dbMenu = await collection.findOne(filter);
        
        if(dbMenu){
            res.status(200).json(dbMenu);
           return;
        }
        
        const result = await collection.insertOne({menu: menu, houseId: new ObjectId(houseId)});
        const createdMenu = await collection.findOne({_id: result.insertedId});
        res.status(201).json(createdMenu);
    } catch(err){
        if(err && err.code === 11000){
            const collection = await getCollection('weeklyMenu');
            const existingMenu = await collection.findOne(filter);
            return res.status(200).json(existingMenu);
        }
        console.error('Error saving weekly menu to MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to save weekly menu' });
    }
})

router.put('/', authMiddleware, async (req, res) => {
    try{
        const {menu, houseId} = req.body || {};
        if(!menu) return res.status(400).json({error: 'Invalid or missing menu'});
        if(!houseId || !ObjectId.isValid(houseId)) return res.status(400).json({error: 'Invalid or missing houseId'});

        const collection = await getCollection('weeklyMenu');
        const filter = {houseId: new ObjectId(houseId)};
        const update = { $set: { menu: menu } };
        const options = { returnDocument: 'after' };

        const result = await collection.findOneAndUpdate(filter, update, options);
        res.json(result);
    } catch(err){
        console.error('Error updating weekly menu in MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to update weekly menu' });
    }
})

module.exports = router;