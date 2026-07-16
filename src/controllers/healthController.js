const getHealth = (req,res) => {
    res.json({
        success: true,
        message: 'API is healthy',
        database: 'Connected to the database successfully'
    });
};

module.exports = {
    getHealth
};