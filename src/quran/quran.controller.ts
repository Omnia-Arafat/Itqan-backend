import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { QuranService } from './quran.service';

@Controller('quran')
export class QuranController {
  constructor(private readonly quranService: QuranService) {}

  @Get('surahs')
  getSurahs() {
    return this.quranService.getSurahs();
  }

  @Get('surahs/:number')
  getSurahInfo(@Param('number', ParseIntPipe) number: number) {
    return this.quranService.getSurahInfo(number);
  }

  @Get('verses/:surahNumber')
  getVerses(
    @Param('surahNumber', ParseIntPipe) surahNumber: number,
    @Query('page') page?: number,
    @Query('perPage') perPage?: number,
    @Query('translations') translations?: string,
  ) {
    return this.quranService.getVerses(surahNumber, page, perPage, translations);
  }

  @Get('verse/:verseKey')
  getVerseByKey(
    @Param('verseKey') verseKey: string,
    @Query('translations') translations?: string,
  ) {
    return this.quranService.getVerseByKey(verseKey, translations);
  }

  @Get('search')
  searchVerses(
    @Query('q') query: string,
    @Query('page') page?: number,
    @Query('size') size?: number,
  ) {
    return this.quranService.searchVerses(query, page, size);
  }

  @Get('audio/:verseKey')
  getAudioForVerse(
    @Param('verseKey') verseKey: string,
    @Query('reciterId') reciterId?: number,
  ) {
    return this.quranService.getAudioForVerse(verseKey, reciterId);
  }

  @Get('reciters')
  getReciters() {
    return this.quranService.getReciters();
  }
}
