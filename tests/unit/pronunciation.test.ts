import { describe, expect, it } from 'vitest';
import { isValidAudioPath, looksLikeMp3 } from '../../src/modules/pronunciation/audio-store.js';
import { ipaOf, mapCambridgePos, termFromCambridgeUrl } from '../../src/modules/pronunciation/cambridge.js';
import { parseCommonsDerivatives, parseWiktionaryPronunciation } from '../../src/modules/pronunciation/wiktionary.js';

const POSTPONE = `==English==
===Pronunciation===
* {{IPA|en|/pəʊstˈpəʊn/|a=RP}}
* {{IPA|en|/poʊstˈpoʊn/|a=GA,CA}}
** {{audio|en|en-us-postpone.ogg|a=US}}
* {{IPA|en|/pəʉstˈpəʉn/|[pɐʉstˈpɐʉn]|a=AU|q2=some speakers}}
** {{audio|en|en-au-postpone.ogg|a=AU}}

===Verb===
{{en-verb}}
==French==
* {{IPA|fr|/x/}}
** {{audio|en|en-uk-french.ogg|a=UK}}`;

const RECORD = `==English==
===Pronunciation===
* {{enPR|rĕkʹôrd|a=RP}}, {{IPA|en|/ˈɹɛk.ɔːd/}}
* {{enPR|rĕkʹərd|rĕkʹôrd|a=GA}}, {{IPA|en|/ˈɹɛk.ɚd/|/ˈɹɛk.oɹd/}}
** {{audio|en|en-us-record-noun.ogg|a=US}}
* {{IPA|en|/ɹɪˈkɔːd/|/ɹə-/|a=RP}}
* {{IPA|en|/ɹəˈkoɹd/|/ɹɪ-/|/ɹi-/|a=GA}}
** {{audio|en|en-us-record-verb.ogg|IPA=/ɹiˈkoɹd/|a=US}}`;

describe('Wiktionary', () => {
  it('lấy phiên âm RP / GA và file giọng US; bỏ giọng Úc và mục ngôn ngữ khác', () => {
    expect(parseWiktionaryPronunciation(POSTPONE)).toEqual({
      uk: { ipa: '/pəʊstˈpəʊn/' },
      us: { file: 'en-us-postpone.ogg', ipa: '/poʊstˈpoʊn/' },
    });
  });

  it('chọn đúng cách đọc theo loại từ (record: n / v), đổi ɹ → r', () => {
    expect(parseWiktionaryPronunciation(RECORD, 'n')).toEqual({
      uk: { ipa: '/ˈrɛk.ɔːd/' },
      us: { file: 'en-us-record-noun.ogg', ipa: '/ˈrɛk.ɚd/' },
    });
    expect(parseWiktionaryPronunciation(RECORD, 'v')).toEqual({
      uk: { ipa: '/rɪˈkɔːd/' },
      us: { file: 'en-us-record-verb.ogg', ipa: '/rəˈkord/' },
    });
  });

  it('phiên âm không ghi giọng dùng cho cả UK lẫn US; trang không có English → rỗng', () => {
    const r = parseWiktionaryPronunciation(['==English==', '* {{IPA|en|/ˌɹiːɪmˈbɜː(ɹ)s/}}', '* {{audio|en|en-us-reimburse.ogg|a=US}}'].join('\n'));
    expect(r.uk.ipa).toBe('/ˌriːɪmˈbɜː(r)s/');
    expect(r.us).toEqual({ file: 'en-us-reimburse.ogg', ipa: '/ˌriːɪmˈbɜː(r)s/' });
    expect(parseWiktionaryPronunciation(['==French==', '* {{IPA|fr|/x/}}'].join('\n'))).toEqual({ uk: {}, us: {} });
  });

  it('đọc link mp3 từ Commons, chỉ nhận upload.wikimedia.org', () => {
    const map = parseCommonsDerivatives({
      query: {
        normalized: [{ from: 'File:en-us-postpone.ogg', to: 'File:En-us-postpone.ogg' }],
        pages: [
          { title: 'File:En-us-postpone.ogg', videoinfo: [{ derivatives: [
            { src: 'https://upload.wikimedia.org/a.ogg', type: 'audio/ogg' },
            { src: 'https://upload.wikimedia.org/transcoded/x/En-us-postpone.ogg.mp3', type: 'audio/mpeg' },
          ] }] },
          { title: 'File:Evil.ogg', videoinfo: [{ derivatives: [{ src: 'https://evil.example/x.mp3', type: 'audio/mpeg' }] }] },
          { title: 'File:Missing.ogg', missing: true },
        ],
      },
    });
    expect([...map]).toEqual([['en-us-postpone.ogg', 'https://upload.wikimedia.org/transcoded/x/En-us-postpone.ogg.mp3']]);
  });
});

describe('Cambridge', () => {
  it.each([
    ['noun', 'n'], ['verb', 'v'], ['phrasal verb', 'phrasal_v'], ['adjective [ before noun ]', 'adj'],
    ['noun [ C ]', 'n'], ['exclamation', 'other'], ['suffix', null],
  ])('loại từ %s → %s', (pos, expected) => expect(mapCambridgePos(pos)).toBe(expected));

  it('lấy từ trong đường dẫn', () => {
    expect(termFromCambridgeUrl('https://dictionary.cambridge.org/dictionary/english/look-forward-to')).toBe('look forward to');
    expect(termFromCambridgeUrl('https://dictionary.cambridge.org/dictionary/english/record?q=x#y')).toBe('record');
    expect(termFromCambridgeUrl('https://dictionary.cambridge.org/')).toBeNull();
  });

  it('chuẩn hóa phiên âm', () => {
    expect(ipaOf(' ˈrek.ɔːd ')).toBe('/ˈrek.ɔːd/');
    expect(ipaOf('/rɪˈkɔːd/')).toBe('/rɪˈkɔːd/');
    expect(ipaOf('  ')).toBeNull();
  });
});

describe('audio-store', () => {
  it('nhận diện mp3', () => {
    expect(looksLikeMp3(Buffer.from('ID3\x04\x00', 'latin1'))).toBe(true);
    expect(looksLikeMp3(Buffer.from([0xff, 0xfb, 0x90, 0x00]))).toBe(true);
    expect(looksLikeMp3(Buffer.from('<!DOCTYPE html>'))).toBe(false);
  });

  it('chỉ chấp nhận đường dẫn file hợp lệ (chống ../)', () => {
    expect(isValidAudioPath('us/wiktionary-0123456789abcdef.mp3')).toBe(true);
    expect(isValidAudioPath('uk/cambridge-0123456789abcdef.mp3')).toBe(true);
    expect(isValidAudioPath('../.env')).toBe(false);
    expect(isValidAudioPath('au/wiktionary-0123456789abcdef.mp3')).toBe(false);
    expect(isValidAudioPath('us/../../x-0123456789abcdef.mp3')).toBe(false);
  });
});
