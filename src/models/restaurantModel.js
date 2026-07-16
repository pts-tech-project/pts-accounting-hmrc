const pool = require("../config/db");

const findAll = async (db = pool) => {
    const sql = `
        SELECT
            id,
            name,
            slug,
            status,
            created_at,
            updated_at
        FROM restaurants
        ORDER BY created_at DESC
    `;

    const [rows] = await db.execute(sql);

    return rows;
};

const findById = async (id, db = pool) => {
    const sql = `
        SELECT
            id,
            name,
            slug,
            status,
            created_at,
            updated_at
        FROM restaurants
        WHERE id = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [id]);

    return rows[0] || null;
};

const findBySlug = async (slug, db = pool) => {
    const sql = `
        SELECT
            id,
            name,
            slug,
            status,
            created_at,
            updated_at
        FROM restaurants
        WHERE slug = ?
        LIMIT 1
    `;

    const [rows] = await db.execute(sql, [slug]);

    return rows[0] || null;
};

const createRestaurant = async (restaurant, db = pool) => {
    const sql = `
        INSERT INTO restaurants (
            id,
            name,
            slug,
            status
        )
        VALUES (?, ?, ?, ?)
    `;

    await db.execute(sql, [
        restaurant.id,
        restaurant.name,
        restaurant.slug,
        restaurant.status
    ]);

    return restaurant;
};

module.exports = {
    findAll,
    findById,
    findBySlug,
    createRestaurant
};