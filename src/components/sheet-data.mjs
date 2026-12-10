// Column names, rather than positions, define each group in one place.
export const slotGroups = [
  { id: 1, label: '① どのStageか', columns: ['カテゴリ名', 'ステージコード', 'ステージ名', '形式'] },
  { id: 2, label: '② どの表か', columns: ['リーグ名', 'トーナメント名'] },
  { id: 3, label: '③ どの枠か', columns: ['枠名', '表示順'] },
  { id: 4, label: '④ 誰が入るか(直接)', columns: ['番号'] },
  { id: 5, label: '⑤ 進出元(共通)', columns: ['進出元の種類', '進出元ステージコード', '進出元ステージ名'] },
  { id: 6, label: '⑥ 進出元(リーグの順位)', columns: ['進出元リーグ名', '進出元順位'] },
  { id: 7, label: '⑦ 進出元(トーナメントの勝敗)', columns: ['進出元トーナメント名', '進出元マッチコード', '進出元マッチの勝敗'] },
  { id: 8, label: '⑧ 試合の設定', columns: ['ゲーム数', '開始回戦'] },
];

export const participantGroups = [
  { id: 1, label: '① 誰か', columns: ['カテゴリ', '番号'] },
  { id: 2, label: '② 選手名', columns: ['選手1', '選手2', '選手1略称', '選手2略称'] },
  { id: 3, label: '③ 所属(ペア共通)', columns: ['所属1', '所属2'] },
  { id: 4, label: '④ 所属(選手ごと)', columns: ['選手1所属1', '選手1所属2', '選手2所属1', '選手2所属2'] },
];

export const scheduleGroups = [
  { id: 1, label: '① いつ・どこで', columns: ['日程区分', 'コート', '順番'] },
  { id: 2, label: '② どのStageか', columns: ['カテゴリ名', 'ステージコード', 'ステージ名'] },
  { id: 3, label: '③ リーグの試合', columns: ['リーグ名', '枠1', '枠2'] },
  { id: 4, label: '④ トーナメントの試合', columns: ['トーナメント名', 'マッチコード', '試合名'] },
  { id: 5, label: '⑤ 試合の設定', columns: ['ゲーム数', '審判番号'] },
];

// CSV quoted fields may contain commas, escaped quotes and line breaks.
export function parseCsv(source) {
  const input = source.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], value = '', quoted = false, closed = false;
  const field = () => { row.push(value); value = ''; closed = false; };
  for (let i = 0; i < input.length; i++) {
    const c = input[i];
    if (quoted) {
      if (c === '"') {
        if (input[i + 1] === '"') { value += '"'; i++; }
        else { quoted = false; closed = true; }
      } else value += c;
    } else if (c === ',') field();
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && input[i + 1] === '\n') i++;
      field(); rows.push(row); row = [];
    } else if (c === '"' && value === '' && !closed) quoted = true;
    else {
      if (closed || c === '"') throw new Error('Invalid CSV quoting');
      value += c;
    }
  }
  if (quoted) throw new Error('Unclosed CSV quote');
  if (row.length || value !== '' || closed) { field(); rows.push(row); }
  if (!rows.length || rows.some((r) => r.length !== rows[0].length)) {
    throw new Error('CSV must have a header and equal column counts');
  }
  return rows;
}

export function columnLetter(index) {
  let label = '';
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    label = String.fromCharCode(65 + (n - 1) % 26) + label;
  }
  return label;
}
