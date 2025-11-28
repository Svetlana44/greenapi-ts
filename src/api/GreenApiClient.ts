import axios, { AxiosResponse } from 'axios';
import Config from '../config/Config';

interface SendMessageRequest {
    chatId: string;
    message: string;
}

interface GetChatHistoryRequest {
    chatId: string;
    count: number;
}

class GreenApiClient {
    private readonly config: Config;

    constructor() {
        this.config = Config.getInstance();
    }

    public async state(): Promise<AxiosResponse> {
        const url = `${this.config.getBaseUrl()}/waInstance${this.config.getIdInstance()}/getStateInstance/${this.config.getApiToken()}`;
        return axios.get(url);
    }

    public async send(message: string): Promise<AxiosResponse> {
        const url = `${this.config.getBaseUrl()}/waInstance${this.config.getIdInstance()}/sendMessage/${this.config.getApiToken()}`;
        const body: SendMessageRequest = {
            chatId: this.config.chatId(),
            message: message,
        };
        return axios.post(url, body, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    public async history(count: number): Promise<AxiosResponse> {
        const url = `${this.config.getBaseUrl()}/waInstance${this.config.getIdInstance()}/getChatHistory/${this.config.getApiToken()}`;
        const body: GetChatHistoryRequest = {
            chatId: this.config.chatId(),
            count: count,
        };
        return axios.post(url, body, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
}

export default GreenApiClient;

