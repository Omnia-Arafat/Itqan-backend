import { HttpService } from '@nestjs/axios';
export declare class QuranService {
    private readonly httpService;
    private readonly apiUrl;
    constructor(httpService: HttpService);
    getSurahs(): Promise<any>;
    getSurahInfo(surahNumber: number): Promise<any>;
    getVerses(surahNumber: number, page?: number, perPage?: number, translations?: string): Promise<any>;
    getVerseByKey(verseKey: string, translations?: string): Promise<any>;
    searchVerses(query: string, page?: number, size?: number): Promise<any>;
    getAudioForVerse(verseKey: string, reciterId?: number): Promise<any>;
    getReciters(): Promise<any>;
}
