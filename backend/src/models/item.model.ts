import { query } from '../config/db';

export interface Item {
    id: number;
    name: string;
    description: string;
    created_at: Date;
}

export const ItemModel = {
    async findAll(): Promise<Item[]> {
        const result = await query('SELECT * FROM items ORDER BY created_at DESC');
        return result.rows;
    },

    async findById(id: number): Promise<Item | null> {
        const result = await query('SELECT * FROM items WHERE id = $1', [id]);
        return result.rows[0] || null;
    },

    async create(name: string, description: string): Promise<Item> {
        const result = await query(
            'INSERT INTO items (name, description) VALUES ($1, $2) RETURNING *',
            [name, description]
        );
        return result.rows[0];
    }
};