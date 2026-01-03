"""
Script para testar manualmente o controle do relé Tuya
Execute este script para testar a comunicação com o relé sem precisar do WhatsApp

Uso:
    python examples/manual_test.py
"""
import asyncio
import sys
import os

# Adiciona o diretório raiz ao path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.services.tuya_service import tuya_service
from app.config import settings


async def test_relay_on():
    """Testa ligar o relé"""
    print("🔌 Tentando ligar o relé...")
    success = await tuya_service.turn_on_relay()
    
    if success:
        print("✅ Relé ligado com sucesso!")
        return True
    else:
        print("❌ Falha ao ligar o relé")
        return False


async def test_relay_off():
    """Testa desligar o relé"""
    print("🔌 Tentando desligar o relé...")
    success = await tuya_service.turn_off_relay()
    
    if success:
        print("✅ Relé desligado com sucesso!")
        return True
    else:
        print("❌ Falha ao desligar o relé")
        return False


async def test_relay_status():
    """Testa obter status do relé"""
    print("📊 Obtendo status do relé...")
    status = await tuya_service.get_relay_status()
    
    if status:
        print(f"✅ Status obtido:")
        for item in status:
            print(f"   - {item.get('code')}: {item.get('value')}")
        return True
    else:
        print("❌ Falha ao obter status")
        return False


async def test_sequence():
    """Executa sequência completa de testes"""
    print("🧪 Iniciando sequência de testes do relé")
    print("=" * 60)
    print(f"Device ID: {settings.tuya_device_id}")
    print(f"Região: {settings.tuya_region}")
    print(f"Duração configurada: {settings.relay_on_duration}s")
    print("=" * 60)
    print()
    
    # Teste 1: Status inicial
    print("1️⃣ Teste 1: Status inicial")
    await test_relay_status()
    print()
    
    await asyncio.sleep(2)
    
    # Teste 2: Ligar relé
    print("2️⃣ Teste 2: Ligar relé")
    success_on = await test_relay_on()
    print()
    
    if not success_on:
        print("⚠️ Teste interrompido - falha ao ligar relé")
        return False
    
    await asyncio.sleep(2)
    
    # Teste 3: Status com relé ligado
    print("3️⃣ Teste 3: Status com relé ligado")
    await test_relay_status()
    print()
    
    # Teste 4: Aguardar
    duration = settings.relay_on_duration
    print(f"4️⃣ Teste 4: Aguardando {duration} segundos (simulando timer)...")
    for i in range(duration, 0, -1):
        print(f"   ⏱️  {i} segundos restantes...", end="\r")
        await asyncio.sleep(1)
    print()
    print()
    
    # Teste 5: Desligar relé
    print("5️⃣ Teste 5: Desligar relé")
    success_off = await test_relay_off()
    print()
    
    if not success_off:
        print("⚠️ Teste interrompido - falha ao desligar relé")
        return False
    
    await asyncio.sleep(2)
    
    # Teste 6: Status final
    print("6️⃣ Teste 6: Status final")
    await test_relay_status()
    print()
    
    print("=" * 60)
    print("✅ Sequência de testes concluída com sucesso!")
    print("=" * 60)
    return True


async def interactive_mode():
    """Modo interativo para controle manual"""
    print("\n🎮 Modo Interativo - Controle Manual do Relé")
    print("=" * 60)
    print("Comandos disponíveis:")
    print("  1 - Ligar relé")
    print("  0 - Desligar relé")
    print("  s - Ver status")
    print("  t - Executar teste completo")
    print("  q - Sair")
    print("=" * 60)
    
    while True:
        try:
            command = input("\n>>> Comando: ").strip().lower()
            
            if command == "1":
                await test_relay_on()
            elif command == "0":
                await test_relay_off()
            elif command == "s":
                await test_relay_status()
            elif command == "t":
                await test_sequence()
            elif command == "q":
                print("\n👋 Encerrando...")
                break
            else:
                print("❌ Comando inválido")
                
        except KeyboardInterrupt:
            print("\n\n👋 Encerrando...")
            break
        except Exception as e:
            print(f"❌ Erro: {e}")


def main():
    """Função principal"""
    print("=" * 60)
    print("   TESTE MANUAL - Tuya Relay Control")
    print("=" * 60)
    print()
    print("Escolha o modo:")
    print("  1 - Teste automático (sequência completa)")
    print("  2 - Modo interativo (controle manual)")
    print("  3 - Apenas status")
    print()
    
    try:
        choice = input(">>> Opção [1]: ").strip() or "1"
        print()
        
        if choice == "1":
            asyncio.run(test_sequence())
        elif choice == "2":
            asyncio.run(interactive_mode())
        elif choice == "3":
            asyncio.run(test_relay_status())
        else:
            print("❌ Opção inválida")
            return 1
        
        return 0
        
    except KeyboardInterrupt:
        print("\n\n⚠️ Teste interrompido pelo usuário")
        return 1
    except Exception as e:
        print(f"\n\n❌ Erro inesperado: {e}")
        import traceback
        traceback.print_exc()
        return 1


if __name__ == "__main__":
    sys.exit(main())

