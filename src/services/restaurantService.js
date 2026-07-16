const { randomUUID } = require("crypto");

const pool = require("../config/db");

const RestaurantModel = require("../models/restaurantModel");
const BranchModel = require("../models/branchModel");
const BranchAddressModel = require("../models/branchAddressModel");
const BranchContactModel = require("../models/branchContactModel");
const BranchBusinessDetailsModel = require(
    "../models/branchBusinessDetailsModel"
);

const AppError = require("../errors/AppError");

const getRestaurants = async () => {
    return RestaurantModel.findAll();
};

const getRestaurantById = async (id) => {
    const restaurant = await RestaurantModel.findById(id);

    if (!restaurant) {
        throw new AppError("Restaurant not found", 404);
    }

    return restaurant;
};


const createRestaurant  = async (registrationData) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const existingRestaurant =
            await RestaurantModel.findBySlug(
                registrationData.restaurant.slug,
                connection
            );

        if (existingRestaurant) {
            throw new AppError(
                "Restaurant slug already exists",
                409
            );
        }

        const restaurant = {
            id: randomUUID(),
            name: registrationData.restaurant.name,
            slug: registrationData.restaurant.slug,
            status: "pending_verification"
        };

        const branch = {
            id: randomUUID(),
            restaurantId: restaurant.id,
            name: registrationData.branch.name,
            code: registrationData.branch.code,
            isMainBranch:
                registrationData.branch.isMainBranch ?? true,
            status: "active"
        };

        const address = {
            id: randomUUID(),
            branchId: branch.id,
            addressLine1:
                registrationData.address.addressLine1,
            addressLine2:
                registrationData.address.addressLine2 ?? null,
            city: registrationData.address.city,
            state:
                registrationData.address.state ?? null,
            postalCode:
                registrationData.address.postalCode ?? null,
            countryCode:
                registrationData.address.countryCode
        };

        const contact = {
            id: randomUUID(),
            branchId: branch.id,
            contactName:
                registrationData.contact.contactName,
            email: registrationData.contact.email,
            phoneNumber:
                registrationData.contact.phoneNumber ?? null
        };

        const businessDetails = {
            id: randomUUID(),
            branchId: branch.id,
            legalBusinessName:
                registrationData.businessDetails
                    ?.legalBusinessName ?? null,
            taxVatNumber:
                registrationData.businessDetails
                    ?.taxVatNumber ?? null,
            businessRegistrationNumber:
                registrationData.businessDetails
                    ?.businessRegistrationNumber ?? null
        };

        await RestaurantModel.createRestaurant(
            restaurant,
            connection
        );

        await BranchModel.createBranch(
            branch,
            connection
        );

        await BranchAddressModel.createBranchAddress(
            address,
            connection
        );

        await BranchContactModel.createBranchContact(
            contact,
            connection
        );

        await BranchBusinessDetailsModel
            .createBranchBusinessDetails(
                businessDetails,
                connection
            );

        await connection.commit();

        return {
            restaurant,
            branch,
            address,
            contact,
            businessDetails
        };
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = {
    getRestaurants,
    getRestaurantById,
    createRestaurant
};