import axios from 'axios';

const API_URL = 'http://localhost:8000/api/auth/setup-admin';

async function initAdmin() {
  try {
    console.log('👤 Criando usuário admin inicial...');
    const response = await axios.post(API_URL, {
      username: 'admin',
      password: 'admin123'
    });
    console.log('✅ Sucesso:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('⚠️ Aviso:', error.response.data.error);
    } else {
      console.error('❌ Erro:', error.message);
    }
  }
}

initAdmin();
