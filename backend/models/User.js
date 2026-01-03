import { DataTypes } from 'sequelize';
import sequelize from '../database.js';
import bcrypt from 'bcryptjs';

const User = sequelize.define('User', {
    username: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

// Hook para hash de senha antes de salvar
User.beforeCreate(async (user) => {
    if (user.password) {
        user.password = await bcrypt.hash(user.password, 10);
    }
});

// Método para verificar senha
User.prototype.checkPassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

export default User;
