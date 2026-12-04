import { describe, expect, it } from 'vitest';
// @ts-expect-error – module JS thuần của giao diện
import * as ai from '../../public/js/vocab/ai.js';

const chatGptAnswer = `Dưới đây là kết quả:
\`\`\`json
{
  "word": "postpone",
  "part_of_speech": "Verb",
  "ipa_uk": "pəʊstˈpəʊn",
  "ipa_us": "/poʊstˈpoʊn/",
  "meaning_vi": "hoãn lại",
  "topic": "họp / hội nghị / sự kiện",
  "word_family": { "n": "postponement", "v": "postpone", "adj": "", "adv": "-" },
  "synonyms": ["delay", "put off", "Delay", "postpone"],
  "antonyms": "advance, bring forward",
  "phrases": [
    { "phrase": "postpone a meeting", "meaning_vi": "hoãn cuộc họp", "example": "They postponed the meeting." },
    "postpone indefinitely",
  ],
  "examples": [ { "en": "The launch was postponed.", "vi": "Buổi ra mắt bị hoãn." } ],
  "confusables": [ { "word": "cancel", "difference_vi": "cancel = hủy hẳn" } ],
}
\`\`\`
Chúc bạn học tốt!`;

describe('parseWordResult', () => {
  const r = ai.parseWordResult(chatGptAnswer);

  it('đọc được JSON có rào ```json, chữ thừa và dấu phẩy thừa', () => {
    expect(r.term).toBe('postpone');
    expect(r.meaningVi).toBe('hoãn lại');
  });

  it('chuẩn hóa loại từ, IPA và chủ đề', () => {
    expect(r.partOfSpeech).toBe('v');
    expect(r.ipaUk).toBe('/pəʊstˈpəʊn/');
    expect(r.ipaUs).toBe('/poʊstˈpoʊn/');
    expect(r.topic).toBe('Họp / Hội nghị / Sự kiện');
  });

  it('word family bỏ ô trống và "-"', () => {
    expect(r.wordFamily).toEqual({ n: 'postponement', v: 'postpone' });
  });

  it('quan hệ: bỏ trùng, bỏ chính từ đó, nhận chuỗi phân tách bằng dấu phẩy', () => {
    expect(r.relations).toEqual([
      { relation: 'synonym', text: 'delay', note: '' },
      { relation: 'synonym', text: 'put off', note: '' },
      { relation: 'antonym', text: 'advance', note: '' },
      { relation: 'antonym', text: 'bring forward', note: '' },
      { relation: 'confusable', text: 'cancel', note: 'cancel = hủy hẳn' },
    ]);
  });

  it('cụm từ dạng object hoặc chuỗi; ví dụ thành câu ai_example', () => {
    expect(r.phrases).toHaveLength(2);
    expect(r.phrases[1]).toEqual({ phrase: 'postpone indefinitely', meaningVi: '', example: '' });
    expect(r.sentences).toEqual([{ en: 'The launch was postponed.', vi: 'Buổi ra mắt bị hoãn.', kind: 'ai_example' }]);
  });

  it('chấp nhận dạng cũ "ipa" và ngoặc kép cong', () => {
    const old = ai.parseWordResult('{ “word”: “order”, “part_of_speech”: “n | v”, “ipa”: “/ˈɔːdə/” }');
    expect(old.partOfSpeech).toBe('n');
    expect(old.ipaUk).toBe('/ˈɔːdə/');
    expect(old.ipaUs).toBe('/ˈɔːdə/');
  });

  it('báo lỗi dễ hiểu khi không có JSON', () => {
    expect(() => ai.parseWordResult('')).toThrow('Chưa dán');
    expect(() => ai.parseWordResult('xin chào')).toThrow('Không tìm thấy');
    expect(() => ai.parseWordResult('{ word: postpone }')).toThrow('JSON không hợp lệ');
  });
});

describe('normalizePos', () => {
  it.each([
    ['noun', 'n'], ['Adjective', 'adj'], ['adv.', 'adv'], ['phrasal verb', 'phrasal_v'],
    ['verb (transitive)', 'v'], ['phrasal_v', 'phrasal_v'], ['xyz', null], [undefined, null],
  ])('%s → %s', (input, expected) => {
    expect(ai.normalizePos(input)).toBe(expected);
  });
});

describe('prompt', () => {
  it('prompt từ có tên từ, ipa_uk / ipa_us và danh sách chủ đề', () => {
    const p = ai.buildWordPrompt('  postpone ', 'v');
    expect(p).toContain('"word": "postpone"');
    expect(p).toContain('ipa_uk');
    expect(p).toContain('ipa_us');
    expect(p).toContain('Họp / Hội nghị / Sự kiện');
  });

  it('kiểm tra câu: đọc kết quả sai / đúng', () => {
    expect(ai.buildSentenceCheckPrompt('advance', 'I advance it.')).toContain('"I advance it."');
    expect(ai.parseSentenceCheck('{"is_correct": false, "corrected": "We moved it forward.", "explanation_vi": "Sai nghĩa"}')).toEqual({
      isCorrect: false, corrected: 'We moved it forward.', explanation: 'Sai nghĩa',
    });
    expect(ai.parseSentenceCheck('{"is_correct": true, "corrected": "", "explanation_vi": "Tốt"}').isCorrect).toBe(true);
    expect(() => ai.parseSentenceCheck('{"is_correct": false}')).toThrow('corrected');
  });
});
