const pool = require("../config/db");

const createBranchContact = async (contact, db = pool) => {
    const sql = `
        INSERT INTO branch_contacts (
            id,
            branch_id,
            contact_name,
            email,
            phone_number,
            email_verified,
            phone_verified
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await db.execute(sql, [
        contact.id,
        contact.branchId,
        contact.contactName,
        contact.email,
        contact.phoneNumber,
        false,
        false
    ]);

    return contact;
};

module.exports = {
    createBranchContact
};