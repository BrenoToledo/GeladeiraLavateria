import { DataTypes } from 'sequelize';
import sequelize from '../database.js';

const Order = sequelize.define('Order', {
    order_nsu: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    customer_name: {
        type: DataTypes.STRING
    },
    customer_email: {
        type: DataTypes.STRING
    },
    customer_phone: {
        type: DataTypes.STRING
    },
    total: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'pending' // pending, paid, failed
    },
    items: {
        type: DataTypes.TEXT, // Armazenado como JSON string
        allowNull: false,
        get() {
            const rawValue = this.getDataValue('items');
            return rawValue ? JSON.parse(rawValue) : [];
        },
        set(value) {
            this.setDataValue('items', JSON.stringify(value));
        }
    },
    transaction_nsu: {
        type: DataTypes.STRING,
        allowNull: true
    }
});

export default Order;
