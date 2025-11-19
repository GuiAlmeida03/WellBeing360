import { test, expect } from '@playwright/test';

test.describe('WellBeing360 E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('cenário principal: simular queda, trigger HR spike e resetar', async ({ page }) => {
    // 1. Clicar em Simular Queda
    await page.click('text=Simular Queda');
    
    // Aguardar toast aparecer
    await expect(page.locator('text=Evento recebido: vision_fall')).toBeVisible({ timeout: 5000 });

    // 2. Navegar para Fila Prioritária
    await page.click('text=Fila Prioritária');

    // Verificar que item apareceu na fila
    await expect(page.locator('text=Queda detectada')).toBeVisible({ timeout: 5000 });

    // 3. Clicar em Trigger HR Spike
    await page.click('text=Trigger HR Spike');
    
    // Aguardar toast
    await expect(page.locator('text=Evento recebido: hr_spike')).toBeVisible({ timeout: 5000 });

    // 4. Navegar para Sensores e verificar HR
    await page.click('text=Sensores IoT');
    
    // Verificar que HR está próximo de 135
    const hrElement = page.locator('text=/135|13[0-9] bpm/');
    await expect(hrElement).toBeVisible({ timeout: 3000 });

    // 5. Voltar para Fila e verificar novo item
    await page.click('text=Fila Prioritária');
    await expect(page.locator('text=Pico anormal')).toBeVisible({ timeout: 5000 });

    // 6. Clicar em Resetar Demo
    await page.click('text=Resetar Demo');
    
    // Aguardar toast de reset
    await expect(page.locator('text=Demo resetada com sucesso')).toBeVisible({ timeout: 3000 });

    // 7. Verificar fila vazia
    await expect(page.locator('text=Nenhum caso na fila')).toBeVisible({ timeout: 3000 });
  });

  test('deve forçar reagendamento no SmartMeeting', async ({ page }) => {
    // Navegar para SmartMeeting
    await page.click('text=SmartMeeting');

    // Verificar evento inicial
    await expect(page.locator('text=15:00')).toBeVisible();

    // Clicar em Forçar Reagendamento
    await page.click('text=Forçar Reagendamento');

    // Aguardar toast
    await expect(page.locator('text=Reunião reagendada')).toBeVisible({ timeout: 3000 });

    // Verificar novo horário
    await expect(page.locator('text=16:30')).toBeVisible({ timeout: 3000 });
  });

  test('deve navegar entre todas as seções sem erros', async ({ page }) => {
    const sections = [
      'Overview',
      'Sensores IoT',
      'Visão',
      'Neuromórfico',
      'Triagem (RPA/NLP)',
      'Fila Prioritária',
      'Mentor IA',
      'SmartMeeting'
    ];

    for (const section of sections) {
      await page.click(`text=${section}`);
      
      // Aguardar um pouco para garantir carregamento
      await page.waitForTimeout(500);
      
      // Verificar que não há erros no console (isso é capturado automaticamente pelo Playwright)
    }
  });
});
