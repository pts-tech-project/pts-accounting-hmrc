const pool = require("../config/db");

const createBranchAddress = async (address, db = pool) => {

    const sql = `
        INSERT INTO branch_addresses (
            id,
            branch_id,
            address_line1,
            address_line2,
            city,
            state,
            postal_code,
            country_code
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await db.execute(sql, [
        address.id,
        address.branchId,
        address.addressLine1,
        address.addressLine2,
        address.city,
        address.state,
        address.postalCode,
        address.countryCode
    ]);

    return address;
};

module.exports = {
    createBranchAddress
};