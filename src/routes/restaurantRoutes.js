const express = require("express");

const {
    getRestaurants,
    getRestaurantById,
    createRestaurant
} = require("../controllers/restaurantController");

const {
    createRestaurantValidator
} = require("../validators/restaurantValidator");

const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/", getRestaurants);

router.get("/:id", getRestaurantById);

router.post(
    "/",
    createRestaurantValidator,
    validateRequest,
    createRestaurant
);

module.exports = router;