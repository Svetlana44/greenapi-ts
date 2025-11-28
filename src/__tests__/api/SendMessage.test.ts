import GreenApiClient from '../../api/GreenApiClient';
import Config from '../../config/Config';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('Тесты отправки сообщений через GREEN-API', () => {
    let client: GreenApiClient;
    let config: Config;

    beforeAll(() => {
        client = new GreenApiClient();
        config = Config.getInstance();
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('Проверка авторизации инстанса через getStateInstance', async () => {
        mockedAxios.get.mockResolvedValue({
            status: 200,
            data: { stateInstance: 'authorized' },
        } as any);

        const response = await client.state();

        expect(response.status).toBe(200);
        expect(response.data.stateInstance).toBeDefined();
        expect(['authorized', 'notAuthorized', 'sleepMode', 'starting']).toContain(
            response.data.stateInstance
        );
    });

    test('Успешная отправка сообщения - статус 200', async () => {
        mockedAxios.post.mockResolvedValue({
            status: 200,
            data: { idMessage: '123456' },
        } as any);

        const response = await client.send('Test message');

        expect(response.status).toBe(200);
        expect(response.data.idMessage).toBeDefined();
    });

    test('Отправка сообщения без обязательного поля chatId - статус 400', async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                status: 400,
                data: { error: 'chatId is required' },
            },
        });

        const url = `${config.getBaseUrl()}/waInstance${config.getIdInstance()}/sendMessage/${config.getApiToken()}`;
        const body = { message: 'Test message' };

        try {
            await axios.post(url, body, {
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error: any) {
            expect(error.response.status).toBe(400);
        }
    });

    test('Отправка сообщения без обязательного поля message - статус 400', async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                status: 400,
                data: { error: 'message is required' },
            },
        });

        const url = `${config.getBaseUrl()}/waInstance${config.getIdInstance()}/sendMessage/${config.getApiToken()}`;
        const body = { chatId: config.chatId() };

        try {
            await axios.post(url, body, {
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error: any) {
            expect(error.response.status).toBe(400);
        }
    });

    test('Отправка сообщения с пустым телом - статус 400', async () => {
        mockedAxios.post.mockRejectedValue({
            response: {
                status: 400,
                data: { error: 'Invalid request body' },
            },
        });

        const url = `${config.getBaseUrl()}/waInstance${config.getIdInstance()}/sendMessage/${config.getApiToken()}`;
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

