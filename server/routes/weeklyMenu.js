const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');
const { ObjectId } = require('mongodb');

//TODO
function authMiddleware(req, res, next){
    next();
}
//Only one menu per house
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
    try{
        const {menu, houseId} = req.body || {};
        if(!menu) return res.status(400).json({error: 'Invalid or missing menu'});
        if(!houseId || !ObjectId.isValid(houseId)) return res.status(400).json({error: 'Invalid or missing houseId'});

        const collection = await getCollection('weeklyMenu');
        const filter = {houseId: new ObjectId(houseId)};
        const dbMenu = await collection.findOne(filter);

        if(dbMenu){
           res.status(400).json({error: 'Menu already exists for this house. Use PUT to update.'});
           return;
        }
        
        const result = await collection.insertOne({menu: menu, houseId: new ObjectId(houseId)});
        const createdMenu = await collection.findOne({_id: result.insertedId});
        res.status(201).json(createdMenu);
    } catch(err){
        console.error('Error saving weekly menu to MongoDB:', err && err.message);
        return res.status(500).json({ error: 'Failed to save weekly menu' });
    }
})

module.exports = router;