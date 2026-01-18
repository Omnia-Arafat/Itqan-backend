import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class QuranService {
  private readonly apiUrl = 'https://api.quran.com/api/v4';

  constructor(private readonly httpService: HttpService) {}

  async getSurahs() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/chapters`),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch surahs from Quran.com',
        error.response?.status || 500,
      );
    }
  }

  async getSurahInfo(surahNumber: number) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/chapters/${surahNumber}`),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch surah info',
        error.response?.status || 500,
      );
    }
  }

  async getVerses(
    surahNumber: number,
    page?: number,
    perPage: number = 50,
    translations: string = '131', // English - Saheeh International
  ) {
    try {
      const params: any = {
        translations,
        per_page: perPage,
      };

      if (page) {
        params.page = page;
      }

      const response = await firstValueFrom(
        this.httpService.get(
          `${this.apiUrl}/verses/by_chapter/${surahNumber}`,
          { params },
        ),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch verses',
        error.response?.status || 500,
      );
    }
  }

  async getVerseByKey(verseKey: string, translations: string = '131') {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/verses/by_key/${verseKey}`, {
          params: { translations },
        }),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch verse',
        error.response?.status || 500,
      );
    }
  }

  async searchVerses(query: string, page: number = 1, size: number = 20) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/search`, {
          params: {
            q: query,
            page,
            size,
          },
        }),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to search verses',
        error.response?.status || 500,
      );
    }
  }

  async getAudioForVerse(verseKey: string, reciterId: number = 7) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.apiUrl}/recitations/${reciterId}/by_ayah/${verseKey}`,
        ),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch audio',
        error.response?.status || 500,
      );
    }
  }

  async getReciters() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.apiUrl}/resources/recitations`),
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch reciters',
        error.response?.status || 500,
      );
    }
  }
}
