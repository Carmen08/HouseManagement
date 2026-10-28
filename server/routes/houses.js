const express = require('express')
const router = express.Router()

const { getCollection } = require('../mongo');

//TODO
function authMiddleware(req, res, next){
    next();
}

function normalizeHouse(house){
    if(!house) return house;
    const normalized = {...normalized};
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

module.exports = router;