const RestaurantService = require("../services/restaurantService");

const getRestaurants = async (req, res, next) => {
    try {
        const restaurants =
            await RestaurantService.getRestaurants();

        res.status(200).json({
            success: true,
            message: "Restaurants retrieved successfully",
            data: restaurants
        });
    } catch (error) {
        next(error);
    }
};

const getRestaurantById = async (req, res, next) => {
    try {
        const restaurant =
            await RestaurantService.getRestaurantById(
                req.params.id
            );

        res.status(200).json({
            success: true,
            message: "Restaurant retrieved successfully",
            data: restaurant
        });
    } catch (error) {
        next(error);
    }
};

const createRestaurant = async (req, res, next) => {
    try {
        const registration =
            await RestaurantService.createRestaurant(req.body);

        res.status(201).json({
            success: true,
            message:
                "Restaurant registration submitted successfully",
            data: registration
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getRestaurants,
    getRestaurantById,
    createRestaurant
};