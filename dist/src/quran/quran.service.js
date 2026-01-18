"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuranService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let QuranService = class QuranService {
    httpService;
    apiUrl = 'https://api.quran.com/api/v4';
    constructor(httpService) {
        this.httpService = httpService;
    }
    async getSurahs() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/chapters`));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch surahs from Quran.com', error.response?.status || 500);
        }
    }
    async getSurahInfo(surahNumber) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/chapters/${surahNumber}`));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch surah info', error.response?.status || 500);
        }
    }
    async getVerses(surahNumber, page, perPage = 50, translations = '131') {
        try {
            const params = {
                translations,
                per_page: perPage,
            };
            if (page) {
                params.page = page;
            }
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/verses/by_chapter/${surahNumber}`, { params }));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch verses', error.response?.status || 500);
        }
    }
    async getVerseByKey(verseKey, translations = '131') {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/verses/by_key/${verseKey}`, {
                params: { translations },
            }));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch verse', error.response?.status || 500);
        }
    }
    async searchVerses(query, page = 1, size = 20) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/search`, {
                params: {
                    q: query,
                    page,
                    size,
                },
            }));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to search verses', error.response?.status || 500);
        }
    }
    async getAudioForVerse(verseKey, reciterId = 7) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/recitations/${reciterId}/by_ayah/${verseKey}`));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch audio', error.response?.status || 500);
        }
    }
    async getReciters() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.apiUrl}/resources/recitations`));
            return response.data;
        }
        catch (error) {
            throw new common_1.HttpException('Failed to fetch reciters', error.response?.status || 500);
        }
    }
};
exports.QuranService = QuranService;
exports.QuranService = QuranService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], QuranService);
//# sourceMappingURL=quran.service.js.map