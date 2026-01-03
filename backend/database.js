import { Sequelize } from 'sequelize';
import path from 'path';

// Configuração do SQLite com Sequelize
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'smart-fridge.sqlite'), // Arquivo do banco
  logging: false // Desativar logs de SQL no terminal
});

export default sequelize;
