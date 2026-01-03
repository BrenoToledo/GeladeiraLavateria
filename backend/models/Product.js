import { DataTypes } from 'sequelize';
import sequelize from '../database.js';

const Product = sequelize.define('Product', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    image: {
        type: DataTypes.STRING, // URL ou Caminho da imagem
        allowNull: true
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: 'Geral'
    }
});

export default Product;
