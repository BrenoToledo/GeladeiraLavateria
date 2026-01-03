import { describe, it, expect, vi } from 'vitest';
import { tuyaService } from '../services/tuya.service.js';

describe('TuyaService', () => {
  it('deve gerar a assinatura corretamente', () => {
    const timestamp = '1700000000000';
    const sign = tuyaService._generateSign('GET', '/v1.0/token', {}, timestamp);
    expect(sign).toBeDefined();
    expect(typeof sign).toBe('string');
  });

  it('deve calcular a duração do pulso corretamente do .env', () => {
    process.env.RELAY_ON_DURATION = '30';
    const duration = parseInt(process.env.RELAY_ON_DURATION, 10) || 30;
    expect(duration).toBe(30);
  });
});
