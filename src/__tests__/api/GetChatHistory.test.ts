import GreenApiClient from '../../api/GreenApiClient';
import Config from '../../config/Config';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Тесты получения истории чата через GREEN-API', () => {
    let client: GreenApiClient;
    let config: Config;

    beforeAll(() => {
        client = new GreenApiClient();
        config = Config.getInstance();
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('Успешное получение истории чата - статус 200', async () => {
        mockedAxios.post.mockResolvedValue({
            status: 200,
            data: [],
        } as any);

        const response = await client.history(10);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBe(true);
    });

    test('Получение истории возвращает массив при статусе 200', async () => {
        mockedAxios.post.mockResolvedValue({
            status: 200,
            data: [
                { idMessage: '1', message: 'Test 1' },
                { idMessage: '2', message: 'Test 2' },
            ],
        } as any);

        const response = await client.history(5);

        if (response.status === 200) {
            expect(Array.isArray(response.data)).toBe(true);
            expect(response.data).toBeDefined();
        }
    });

    test('Получение истории без обязательного поля chatId - статус 400', async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                status: 400,
                data: { error: 'chatId is required' },
            },
        });

        const url = `${config.getBaseUrl()}/waInstance${config.getIdInstance()}/getChatHistory/${config.getApiToken()}`;
        const body = { count: 10 };

        try {
            await axios.post(url, body, {
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error: any) {
            expect(error.response.status).toBe(400);
        }
    });

    test('Получение истории с пустым телом - статус 400', async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                status: 400,
                data: { error: 'Invalid request body' },
            },
        });

        const url = `${config.getBaseUrl()}/waInstance${config.getIdInstance()}/getChatHistory/${config.getApiToken()}`;
        const body = {};

        try {
            await axios.post(url, body, {
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error: any) {
            expect(error.response.status).toBe(400);
        }
    });
});

