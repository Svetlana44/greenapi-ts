import { chromium, Browser, Page } from 'playwright';

describe('UI тесты для проверки документации GREEN-API', () => {
    let browser: Browser;
    let page: Page;

    beforeAll(async () => {
        browser = await chromium.launch({ headless: true });
    });

    afterAll(async () => {
        await browser.close();
    });

    beforeEach(async () => {
        page = await browser.newPage();
    });

    afterEach(async () => {
        await page.close();
    });

    test('Проверка открытия документации SendMessage и наличия заголовка', async () => {
        await page.goto('https://green-api.com/docs/api/sending/SendMessage/');
        const title = await page.title();

        expect(title).toBeDefined();
        expect(title).not.toBe('');
        expect(title.length).toBeGreaterThan(0);
    });
});

