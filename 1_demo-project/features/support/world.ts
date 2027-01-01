import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { Browser, Page } from 'playwright';

export class DemoWorld extends World {
  browser!: Browser;
  page!: Page;
  readonly baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
}

setWorldConstructor(DemoWorld);
