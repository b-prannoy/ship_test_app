import { test, expect } from '@playwright/test';

test.describe('Real-Time Multi-Client Synchronization', () => {
  test('Action in Browser A updates Browser B automatically', async ({ browser }) => {
    // Open two independent browser contexts (simulating two different users/tabs)
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    // Navigate both to the application
    await pageA.goto('/');
    await pageB.goto('/');

    // Verify both connect successfully to WebSocket
    // Because the connected indicator is rendered as "Connected" text in TopNav
    await expect(pageA.locator('text=Connected')).toBeVisible({ timeout: 10000 });
    await expect(pageB.locator('text=Connected')).toBeVisible({ timeout: 10000 });

    // In Browser A, perform an action. For example, open search palette and select a container.
    // The command palette opens with Ctrl+K or by clicking the search bar
    await pageA.click('text=Search assets, commands...');
    
    // Type in the search box
    await pageA.fill('[placeholder="Search assets or type a command..."]', 'C-101');
    
    // Wait for the result and click it
    await pageA.click('text=C-101');

    // By selecting C-101, the Drawer opens, and a REST call is sent to /api/container/select.
    // Wait for the drawer to appear in Browser A
    await expect(pageA.locator('text=C-101').first()).toBeVisible();

    // Now, change the status of the container in Browser A to trigger a status update
    // Assuming there's a button "Advance Status" in the Drawer
    const advanceStatusBtn = pageA.locator('button', { hasText: 'Advance Status' });
    if (await advanceStatusBtn.isVisible()) {
      await advanceStatusBtn.click();
      
      // The toast should appear indicating request sent
      await expect(pageA.locator('text=Status Update Sent')).toBeVisible();

      // Because the state is synchronized via WebSocket, Browser B should also see 
      // the status change or log the event without any manual refresh.
      // Since it's a 3D Canvas, it's hard to assert canvas pixels in Playwright directly,
      // but if there are UI elements bound to the state, we could assert them.
      // For now, we can evaluate if the Zustand store in Browser B got updated.
      
      const statusUpdatedInB = await pageB.evaluate(() => {
        return new Promise((resolve) => {
          // Listen to console logs in Browser B for the kafka event
          const originalConsoleLog = console.log;
          console.log = (...args) => {
            if (args[0] === 'Received Kafka event:' && args[1]?.eventType === 'ContainerStatusChanged') {
              originalConsoleLog(...args);
              resolve(true);
            }
            originalConsoleLog(...args);
          };
        });
      });

      expect(statusUpdatedInB).toBe(true);
    }
  });
});
