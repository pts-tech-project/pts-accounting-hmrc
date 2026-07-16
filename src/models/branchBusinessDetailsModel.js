const pool = require("../config/db");

const createBranchBusinessDetails = async (
    businessDetails,
    db = pool
) => {
    const sql = `
        INSERT INTO branch_business_details (
            id,
            branch_id,
            legal_business_name,
            tax_vat_number,
            business_registration_number,
            verified_at
        )
        VALUES (?, ?, ?, ?, ?, NULL)
    `;

    await db.execute(sql, [
        businessDetails.id,
        businessDetails.branchId,
        businessDetails.legalBusinessName,
        businessDetails.taxVatNumber,
        businessDetails.businessRegistrationNumber
    ]);

    return businessDetails;
};

module.exports = {
    createBranchBusinessDetails
};