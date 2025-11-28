import dotenv from 'dotenv';

dotenv.config();

class Config {
    private static instance: Config;
    private readonly idInstance: string;
    private readonly apiToken: string;
    private readonly phone: string;
    private readonly baseUrl: string;

    private constructor() {
        this.idInstance = process.env.ID_INSTANCE || '';
        this.apiToken = process.env.API_TOKEN || '';
        this.phone = process.env.PHONE || '';
        this.baseUrl = 'https://api.green-api.com';
    }

    public static getInstance(): Config {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }

    public getIdInstance(): string {
        return this.idInstance;
    }

    public getApiToken(): string {
        return this.apiToken;
    }

    public getPhone(): string {
        return this.phone;
    }

    public getBaseUrl(): string {
        return this.baseUrl;
    }

    public chatId(): string {
        return `${this.phone}@c.us`;
    }
}

export default Config;

