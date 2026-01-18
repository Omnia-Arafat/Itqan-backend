import { QuranService } from './quran.service';
export declare class QuranController {
    private readonly quranService;
    constructor(quranService: QuranService);
    getSurahs(): Promise<any>;
    getSurahInfo(number: number): Promise<any>;
    getVerses(surahNumber: number, page?: number, perPage?: number, translations?: string): Promise<any>;
    getVerseByKey(verseKey: string, translations?: string): Promise<any>;
    searchVerses(query: string, page?: number, size?: number): Promise<any>;
    getAudioForVerse(verseKey: string, reciterId?: number): Promise<any>;
    getReciters(): Promise<any>;
}
