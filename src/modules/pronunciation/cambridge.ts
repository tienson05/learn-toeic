/** Hàm thuần xử lý dữ liệu Cambridge do bookmarklet gửi về. */

const CAMBRIDGE_POS: Record<string, string> = {
  noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', 'phrasal verb': 'phrasal_v',
  idiom: 'idiom', preposition: 'prep', conjunction: 'conj', pronoun: 'pron', determiner: 'det',
  phrase: 'phrase', exclamation: 'other', 'auxiliary verb': 'v', 'modal verb': 'v',
};

export function mapCambridgePos(pos: string): string | null {
  const first = pos.toLowerCase().split(/[,[(]/)[0]!.trim();
  return CAMBRIDGE_POS[first] ?? null;
}

export const ipaOf = (value?: string) => {
  const ipa = value?.replace(/\s+/g, ' ').trim();
  if (!ipa) return null;
  return ipa.startsWith('/') ? ipa : `/${ipa}/`;
};

/** Từ trong đường dẫn Cambridge: /dictionary/english/look-forward-to → "look forward to" */
export function termFromCambridgeUrl(pageUrl: string): string | null {
  const m = /\/dictionary\/english\/([^/?#]+)/.exec(pageUrl);
  if (!m?.[1]) return null;
  try {
    return decodeURIComponent(m[1]).replace(/-/g, ' ').trim() || null;
  } catch {
    return null;
  }
}

