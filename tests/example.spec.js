// @ts-check
import { test } from '@playwright/test';

test('steps stuff', async () => {
  await test.step('short name', async step => {
    await step.attach('link works', { body: 'nice one' });
  });
  
  
  await test.step('looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong name', async step => {
    await step.attach("link doesn't work", { body: 'oh no' });
  });
});
