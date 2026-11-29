import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';

async function connectVersion(version) {
  const until = Date.now() + 150000;
  while (Date.now() < until) {
    for (const host of ['127.0.0.1','[::1]']) {
      try {
        const browser = await chromium.connectOverCDP('http://'+host+':9222',{timeout:1500});
        const page = browser.contexts()[0]?.pages()[0];
        if (page && await page.evaluate(() => window.__TAURI_INTERNALS__.invoke('plugin:app|version')) === version) return page;
      } catch {}
    }
    await wait(1000);
  }
  throw Error('La app no abrió la versión '+version);
}
const page=await connectVersion('0.1.13');
const pass='Esta bóveda es de prueba 2026';
const name='Prueba de actualización';

  const aviso = page.getByRole('dialog', {name:'Actualizar Escriba'});
  await aviso.getByRole('button',{name:'Actualizar a 0.1.14 y reiniciar'}).waitFor({timeout:50000});
  await aviso.getByRole('button',{name:'Cerrar'}).click();
  await page.getByPlaceholder('Ej.: Laura Ruiz').fill('Prueba');
  await page.locator('input[type=password]').nth(0).fill(pass);
  await page.locator('input[type=password]').nth(1).fill(pass);
  await page.getByRole('button',{name:'Crear bóveda'}).click();
  await page.getByLabel('Lo guardé en un lugar seguro').check();
  await page.getByRole('button',{name:'Empezar'}).click();
  await page.getByRole('button',{name:'Nueva sesión'}).first().click();
  await page.getByPlaceholder('Ej.: Reunión con Juan').fill(name);
  await page.getByRole('button',{name:'Crear sesión'}).click();
  await page.getByRole('heading',{name}).waitFor();
  await page.getByRole('button',{name:'Mi cuenta'}).click();
  await page.getByRole('button',{name:'Bloquear',exact:true}).click();

await page.reload();
const update=page.getByRole('button',{name:'Actualizar a 0.1.14 y reiniciar'});
await update.waitFor({timeout:50000});
await update.click();
console.log('Actualización solicitada desde la app');
const next=await connectVersion('0.1.14');
await next.locator('input[type=password]').fill(pass);
await next.getByRole('button',{name:'Desbloquear',exact:true}).click();
await next.getByRole('button',{name:new RegExp(name)}).first().click();
await next.getByRole('heading',{name}).waitFor();
const fuente=next.getByRole('combobox',{name:'Fuente de grabación'});
await fuente.waitFor();
assert.equal(await fuente.locator('option').filter({hasText:'Zoom de escritorio'}).count(),1);
console.log('La sesión conservada ofrece la nueva fuente de Zoom en Windows.');

const split = next.getByRole('button',{name:'Dividir sesión',exact:true});
const names = next.getByRole('button',{name:'Nombrar voces',exact:true});
assert.equal(await split.count(),0);
assert.equal(await names.count(),0);
await next.getByRole('button',{name:'Opciones de sesión'}).click();
const options = next.getByRole('dialog',{name:'Opciones de sesión'});
await options.getByRole('button',{name:'Renombrar sesión'}).waitFor();
assert.equal(await options.getByRole('button',{name:'Dividir sesión',exact:true}).count(),0);
await options.getByRole('button',{name:'Cerrar',exact:true}).click();
await next.getByRole('button',{name:'Contactos',exact:true}).click();
await next.getByRole('button',{name:'Agregar contacto',exact:true}).click();
await next.getByRole('button',{name:'Tengo un código'}).click();
await next.getByLabel('Código de invitación').waitFor();
console.log('El instalador firmado reinició Escriba 0.1.14 y la bóveda conservó su sesión.');
process.exit(0);
