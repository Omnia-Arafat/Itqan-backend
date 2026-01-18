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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuranController = void 0;
const common_1 = require("@nestjs/common");
const quran_service_1 = require("./quran.service");
let QuranController = class QuranController {
    quranService;
    constructor(quranService) {
        this.quranService = quranService;
    }
    getSurahs() {
        return this.quranService.getSurahs();
    }
    getSurahInfo(number) {
        return this.quranService.getSurahInfo(number);
    }
    getVerses(surahNumber, page, perPage, translations) {
        return this.quranService.getVerses(surahNumber, page, perPage, translations);
    }
    getVerseByKey(verseKey, translations) {
        return this.quranService.getVerseByKey(verseKey, translations);
    }
    searchVerses(query, page, size) {
        return this.quranService.searchVerses(query, page, size);
    }
    getAudioForVerse(verseKey, reciterId) {
        return this.quranService.getAudioForVerse(verseKey, reciterId);
    }
    getReciters() {
        return this.quranService.getReciters();
    }
};
exports.QuranController = QuranController;
__decorate([
    (0, common_1.Get)('surahs'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getSurahs", null);
__decorate([
    (0, common_1.Get)('surahs/:number'),
    __param(0, (0, common_1.Param)('number', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getSurahInfo", null);
__decorate([
    (0, common_1.Get)('verses/:surahNumber'),
    __param(0, (0, common_1.Param)('surahNumber', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('perPage')),
    __param(3, (0, common_1.Query)('translations')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Number, String]),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getVerses", null);
__decorate([
    (0, common_1.Get)('verse/:verseKey'),
    __param(0, (0, common_1.Param)('verseKey')),
    __param(1, (0, common_1.Query)('translations')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getVerseByKey", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('size')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "searchVerses", null);
__decorate([
    (0, common_1.Get)('audio/:verseKey'),
    __param(0, (0, common_1.Param)('verseKey')),
    __param(1, (0, common_1.Query)('reciterId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getAudioForVerse", null);
__decorate([
    (0, common_1.Get)('reciters'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuranController.prototype, "getReciters", null);
exports.QuranController = QuranController = __decorate([
    (0, common_1.Controller)('quran'),
    __metadata("design:paramtypes", [quran_service_1.QuranService])
], QuranController);
//# sourceMappingURL=quran.controller.js.map