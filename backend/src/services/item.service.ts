import { ItemModel } from '../models/item.model';

export const ItemService = {
    async getAllItems() {
        return await ItemModel.findAll();
    },

    async getItemById(id: number) {
        const item = await ItemModel.findById(id);
        if (!item) {
            throw new Error('Item not found'); // This will be caught by error middleware
        }
        return item;
    },

    async createItem(name: string, description: string) {
        if (!name) {
            throw new Error('Item name is required');
        }
        return await ItemModel.create(name, description);
    }
};