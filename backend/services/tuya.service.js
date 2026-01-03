import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

class TuyaService {
  constructor() {
    this.clientId = process.env.TUYA_CLIENT_ID;
    this.secret = process.env.TUYA_SECRET;
    this.deviceId = process.env.TUYA_DEVICE_ID;
    this.region = process.env.TUYA_REGION || 'us';
    this.baseUrl = `https://openapi.tuya${this.region}.com`;
    this.token = null;
    this.tokenExpiry = 0;
    this.isPulsing = false; // Trava para evitar múltiplos pulsos ao mesmo tempo
  }

  // Gerar assinatura para autenticação Tuya
  _generateSign(method, path, body = {}, timestamp) {
    // Para GET ou corpo vazio, o hash é do conteúdo vazio, não de "{}"
    const bodyStr = (method.toUpperCase() === 'GET' || !body || Object.keys(body).length === 0) 
      ? '' 
      : JSON.stringify(body);

    const contentHash = crypto
      .createHash('sha256')
      .update(bodyStr)
      .digest('hex');

    const stringToSign = [
      method.toUpperCase(),
      contentHash,
      '', // Headers vazios por padrão
      path,
    ].join('\n');

    // Se tiver token, ele entra na string. Se não (está pegando token), pula.
    const str = this.clientId + (this.token ? this.token : '') + timestamp + stringToSign;

    return crypto
      .createHmac('sha256', this.secret)
      .update(str, 'utf8')
      .digest('hex')
      .toUpperCase();
  }


  // Obter token de acesso
  async _getAccessToken() {
    const now = Date.now();
    
    // Reutilizar token se ainda válido
    if (this.token && now < this.tokenExpiry) {
      return this.token;
    }

    const timestamp = now.toString();
    const path = '/v1.0/token?grant_type=1';
    const method = 'GET';
    
    const sign = this._generateSign(method, path, {}, timestamp);

    try {
      const response = await axios.get(`${this.baseUrl}${path}`, {
        headers: {
          client_id: this.clientId,
          sign,
          t: timestamp,
          sign_method: 'HMAC-SHA256',
        },
      });

      if (response.data.success) {
        this.token = response.data.result.access_token;
        // Token expira em 2 horas, renovar 5 min antes
        this.tokenExpiry = now + (2 * 60 * 60 * 1000) - (5 * 60 * 1000);
        console.log('✅ Token Tuya obtido com sucesso');
        return this.token;
      } else {
        throw new Error(response.data.msg || 'Falha ao obter token');
      }
    } catch (error) {
      console.error('❌ Erro ao obter token Tuya:', error.message);
      throw error;
    }
  }

  // Fazer requisição autenticada para Tuya API
  async _request(method, path, body = {}) {
    await this._getAccessToken();

    const timestamp = Date.now().toString();
    const sign = this._generateSign(method, path, body, timestamp);

    const config = {
      method,
      url: `${this.baseUrl}${path}`,
      headers: {
        client_id: this.clientId,
        access_token: this.token,
        sign,
        t: timestamp,
        sign_method: 'HMAC-SHA256',
        'Content-Type': 'application/json',
      },
    };

    if (method.toUpperCase() !== 'GET') {
      config.data = body;
    }

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.error('❌ Erro na requisição Tuya:', error.message);
      throw error;
    }
  }

  /**
   * Liga o relé e desliga automaticamente após X segundos
   * @param {number} seconds Duração em segundos
   */
  async pulseRelay(seconds = 30) {
    if (this.isPulsing) {
      console.warn('⚠️ Já existe um ciclo de pulso em andamento. Ignorando novo pedido.');
      return { success: false, error: 'Dispositivo já está em processo de liberação' };
    }

    try {
      this.isPulsing = true;
      console.log(`⏱️ Iniciando ciclo de ${seconds}s da geladeira...`);
      
      // 1. Liga
      const onResult = await this.turnOnRelay();
      if (!onResult.success) {
        this.isPulsing = false;
        return onResult;
      }

      console.log(`⏳ Aguardando ${seconds} segundos...`);

      // 2. Espera
      await new Promise(resolve => setTimeout(resolve, seconds * 1000));

      // 3. Desliga
      console.log('⏰ Tempo esgotado. Desligando relé...');
      const offResult = await this.turnOffRelay();
      
      return {
        success: offResult.success,
        data: offResult.data,
        message: `Ciclo de ${seconds}s concluído`
      };

    } catch (error) {
      console.error('❌ Erro no ciclo do relé:', error);
      return { success: false, error: error.message };
    } finally {
      this.isPulsing = false; // Libera a trava SEMPRE ao final
    }
  }

  async turnOnRelay() {
    try {
      const response = await this._request(
        'POST',
        `/v1.0/devices/${this.deviceId}/commands`,
        {
          commands: [
            {
              code: 'switch_1',
              value: true,
            },
          ],
        }
      );

      if (response.success) {
        console.log(`✅ Relé ligado com sucesso: ${this.deviceId}`);
        return { success: true, data: response.result };
      }

      console.error('❌ Erro ao ligar relé:', response);
      return { success: false, error: response.msg };
    } catch (error) {
      console.error('❌ Exceção ao ligar relé:', error);
      return { success: false, error: error.message };
    }
  }

  async turnOffRelay() {
    try {
      const response = await this._request(
        'POST',
        `/v1.0/devices/${this.deviceId}/commands`,
        {
          commands: [
            {
              code: 'switch_1',
              value: false,
            },
          ],
        }
      );

      if (response.success) {
        console.log(`✅ Relé desligado com sucesso: ${this.deviceId}`);
        return { success: true, data: response.result };
      }

      console.error('❌ Erro ao desligar relé:', response);
      return { success: false, error: response.msg };
    } catch (error) {
      console.error('❌ Exceção ao desligar relé:', error);
      return { success: false, error: error.message };
    }
  }

  async getRelayStatus() {
    try {
      const response = await this._request(
        'GET',
        `/v1.0/devices/${this.deviceId}/status`
      );

      if (response.success) {
        console.log('✅ Status do relé obtido:', response.result);
        return { success: true, data: response.result };
      }

      console.error('❌ Erro ao obter status do relé:', response);
      return { success: false, error: response.msg };
    } catch (error) {
      console.error('❌ Exceção ao obter status do relé:', error);
      return { success: false, error: error.message };
    }
  }
}

export const tuyaService = new TuyaService();
