const { body } = require("express-validator");

const createRestaurantValidator = [
    body("restaurant.name")
        .trim()
        .notEmpty()
        .withMessage("Restaurant name is required")
        .isLength({ max: 150 })
        .withMessage("Restaurant name must not exceed 150 characters"),

    body("restaurant.slug")
        .trim()
        .notEmpty()
        .withMessage("Restaurant slug is required")
        .isLength({ max: 180 })
        .withMessage("Restaurant slug must not exceed 180 characters")
        .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .withMessage(
            "Restaurant slug may contain only lowercase letters, numbers, and hyphens"
        ),

    body("branch.name")
        .trim()
        .notEmpty()
        .withMessage("Branch name is required")
        .isLength({ max: 150 })
        .withMessage("Branch name must not exceed 150 characters"),

    body("branch.code")
        .trim()
        .notEmpty()
        .withMessage("Branch code is required")
        .isLength({ max: 30 })
        .withMessage("Branch code must not exceed 30 characters"),

    body("branch.isMainBranch")
        .optional()
        .isBoolean()
        .withMessage("isMainBranch must be true or false"),

    body("address.addressLine1")
        .trim()
        .notEmpty()
        .withMessage("Address line 1 is required")
        .isLength({ max: 150 })
        .withMessage("Address line 1 must not exceed 150 characters"),

    body("address.addressLine2")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 150 })
        .withMessage("Address line 2 must not exceed 150 characters"),

    body("address.city")
        .trim()
        .notEmpty()
        .withMessage("City is required")
        .isLength({ max: 100 })
        .withMessage("City must not exceed 100 characters"),

    body("address.state")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 100 })
        .withMessage("State must not exceed 100 characters"),

    body("address.postalCode")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 20 })
        .withMessage("Postal code must not exceed 20 characters"),

    body("address.countryCode")
        .trim()
        .notEmpty()
        .withMessage("Country code is required")
        .isLength({ min: 2, max: 2 })
        .withMessage("Country code must contain exactly 2 characters")
        .toUpperCase(),

    body("contact.contactName")
        .trim()
        .notEmpty()
        .withMessage("Contact name is required")
        .isLength({ max: 100 })
        .withMessage("Contact name must not exceed 100 characters"),

    body("contact.email")
        .trim()
        .notEmpty()
        .withMessage("Contact email is required")
        .isEmail()
        .withMessage("Contact email must be valid")
        .normalizeEmail()
        .isLength({ max: 150 })
        .withMessage("Contact email must not exceed 150 characters"),

    body("contact.phoneNumber")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 30 })
        .withMessage("Phone number must not exceed 30 characters"),

    body("businessDetails")
        .optional({ nullable: true })
        .isObject()
        .withMessage("Business details must be an object"),

    body("businessDetails.legalBusinessName")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 150 })
        .withMessage(
            "Legal business name must not exceed 150 characters"
        ),

    body("businessDetails.taxVatNumber")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 50 })
        .withMessage("Tax/VAT number must not exceed 50 characters"),

    body("businessDetails.businessRegistrationNumber")
        .optional({ nullable: true })
        .trim()
        .isLength({ max: 50 })
        .withMessage(
            "Business registration number must not exceed 50 characters"
        )
];

module.exports = {
    createRestaurantValidator
};