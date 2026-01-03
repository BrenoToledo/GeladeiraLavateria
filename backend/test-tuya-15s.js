import { tuyaService } from './services/tuya.service.js';
import dotenv from 'dotenv';

// Carrega o .env do diretório atual (backend)
dotenv.config();

console.log('🔌 Testando controle Tuya - Ciclo de 15 segundos');
console.log('═'.repeat(50));
console.log('📋 Configurações:');
console.log(`   Client ID: ${process.env.TUYA_CLIENT_ID ? '✅ Configurado' : '❌ Não encontrado'}`);
console.log(`   Secret: ${process.env.TUYA_SECRET ? '✅ Configurado' : '❌ Não encontrado'}`);
console.log(`   Device ID: ${process.env.TUYA_DEVICE_ID ? '✅ Configurado' : '❌ Não encontrado'}`);
console.log(`   Region: ${process.env.TUYA_REGION || 'us (padrão)'}`);
console.log('═'.repeat(50));

async function testTuya15s() {
  try {
    console.log('\n📡 Conectando com Tuya Cloud...\n');
    
    // Testa o ciclo de 15 segundos
    const result = await tuyaService.pulseRelay(15);
    
    console.log('\n' + '═'.repeat(50));
    if (result.success) {
      console.log('✅ TESTE CONCLUÍDO COM SUCESSO!');
      console.log(`📊 Resultado: ${result.message}`);
      console.log('\n💡 O dispositivo foi ligado e desligado automaticamente após 15 segundos.');
    } else {
      console.log('❌ TESTE FALHOU!');
      console.log(`📊 Erro: ${result.error}`);
    }
    console.log('═'.repeat(50));
    
  } catch (error) {
    console.error('\n❌ Erro durante o teste:', error.message);
    console.error('\n💡 Verifique se as credenciais no .env estão corretas:');
    console.error('   - TUYA_CLIENT_ID');
    console.error('   - TUYA_SECRET');
    console.error('   - TUYA_DEVICE_ID');
    console.error('   - TUYA_REGION (us, eu, cn, etc.)');
  }
}

testTuya15s();
