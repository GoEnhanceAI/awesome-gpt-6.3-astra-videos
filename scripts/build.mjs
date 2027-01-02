import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const input = process.argv[2] ?? 'data/videos.json';
assert(existsSync(input), 'Provide the local dataset: node scripts/build.mjs <path-to-json>');
const data = JSON.parse(readFileSync(input, 'utf8'));
const videos = data.cases;
// These MP4 URLs return 403 or 404. Keep the sources accessible from their covers.
const sourceOnly = new Set(['justfly110-636715', 'donguri_matsu-587048', 'Okumun_vfx-147791', 'noravector-298618']);
const remoteClips = new Set(JSON.parse(readFileSync('data/remote-clips.json', 'utf8')));
const clipUrl = v => remoteClips.has(v.id)
  ? v.media.video_url
  : `https://raw.githubusercontent.com/GoEnhanceAI/awesome-gpt-6.3-astra-videos/main/clips/${v.id}.mp4`;
const groups = [
  ['motion graphics', 'motion'],
  ['3D scene', '3d'],
  ['game', 'games'],
  ['video editing', 'editing'],
  ['physics sim', 'physics'],
  ['music & audio', 'audio'],
  ['UI animation', 'ui'],
];
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;
const counts = key => Object.fromEntries(Object.entries(Object.groupBy(videos, v => v[key])).map(([k, a]) => [k, a.length]));
assert.equal(videos.length, data.count);
assert.deepEqual(counts('category'), data.categories);
assert.deepEqual(counts('prompt_source'), data.prompt_source_counts);
for (const key of ['id', 'post_id']) assert.equal(new Set(videos.map(v => v[key])).size, data.count);
mkdirSync('prompts', { recursive: true });

const languages = ['en', 'es', 'pt', 'ja', 'ko', 'de', 'fr', 'it', 'tr', 'ru', 'zh-CN', 'zh-TW'];
const locales = languages.map(code => {
  const t = JSON.parse(readFileSync(`data/locales/${code}.json`, 'utf8'));
  assert.equal(t.groups.length, groups.length);
  assert.equal(t.labels.length, 4);
  if (code === 'en' || code === 'zh-CN') {
    t.titles ??= {};
    for (const v of videos) t.titles[v.id] ??= code === 'en' ? v.title : v.note_zh;
  }
  for (const v of videos) assert(t.titles[v.id]?.trim(), `${code}: ${v.id}`);
  return { ...t, file: code === 'en' ? 'README.md' : `README.${code}.md` };
});

function switcher(prefix = '', page = 'README') {
  return locales.map(t => link(prefix + pageFile(t, page), t.name)).join(' · ');
}

function pageFile(t, page) {
  return t.file.replace('README', page);
}

const truncated = v => v.prompt_partial && v.prompt_note === 'The post text cuts off before the prompt ends.';

function label(v, t) {
  if (v.prompt_image_url) return t.labels[3];
  if (truncated(v)) return t.partialLabel;
  if (v.prompt_partial) return t.labels[2];
  return t.labels[v.prompt_source === 'paraphrased' ? 1 : 0];
}

for (const v of videos) {
  assert(groups.some(([key]) => key === v.category));
  assert(existsSync(`previews/${v.id}.jpg`), v.id);
  if (remoteClips.has(v.id)) {
    const url = new URL(v.media.video_url);
    assert(url.origin === 'https://video.twimg.com' && url.pathname.endsWith('.mp4'), v.id);
  } else if (!sourceOnly.has(v.id)) {
    assert(existsSync(`clips/${v.id}.mp4`), v.id);
  }
  assert(v.post_url.endsWith('/' + v.post_id) && v.description && v.note_zh, v.id);
  assert.equal(v.prompt_source === 'none', !v.prompt.trim(), v.id);
  if (!v.prompt && !v.prompt_image_url) continue;
  const source = v.prompt_source_post_url
    || v.prompt_note?.match(/https:\/\/x\.com\/\w+\/status\/\d+/)?.[0]
    || (v.prompt && v.post_text?.includes(v.prompt) && v.post_url);
  assert(source, v.id);
  const lines = [`# ${locales[0].titles[v.id]}`, locales[languages.indexOf('zh-CN')].titles[v.id],
    `[![Video preview](../previews/${v.id}.jpg)](${clipUrl(v)})`,
    `[@${v.author_handle} on X](${v.post_url}) · [MP4](${clipUrl(v)}) · [Prompt source / 来源](${source})`,
    `## ${label(v, locales[0])} / ${label(v, locales[languages.indexOf('zh-CN')])}`];
  if (v.prompt_partial) lines.push(v.prompt_note + (truncated(v)
    ? ' 原帖中的提示词被截断。' : ' 未公开初始提示词。'));
  if (v.prompt_image_url) {
    lines.push('Shared in a reply, not transcribed. 作者回复中的图片，未转写。', `![Prompt image](${v.prompt_image_url})`);
  } else if (v.prompt_source === 'paraphrased') {
    lines.push('The creator described the request. This is not the verbatim prompt.', v.prompt);
  } else {
    lines.push(['```text', v.prompt, '```'].join('\n'));
  }
  lines.push(switcher('../'));
  writeFileSync(`prompts/${v.id}.md`, lines.join('\n\n') + '\n');
}

// Animated GIFs have no source duration; use the measured clip lengths.
const clipDurations = new Map([['yongongx-975783', 32000], ['tonagai-426000', 7542]]);
function card(v, t) {
  const duration = v.media.duration_ms ?? clipDurations.get(v.id);
  const seconds = Math.round(duration / 1000);
  const time = duration ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') : 'GIF';
  const title = t.titles[v.id] + (sourceOnly.has(v.id) ? ' (X)' : '');
  const prompt = v.prompt || v.prompt_image_url ? ' · ' + link(`prompts/${v.id}.md`, label(v, t)) : '';
  return `<td width="33%" valign="top">
<a href="${esc(sourceOnly.has(v.id) ? v.post_url : clipUrl(v))}"><img width="100%" src="previews/${v.id}.jpg" alt=""><br>
<b>${esc(title)}</b></a><br>
<sub>${link(v.post_url, '@' + v.author_handle)} · ${time}${prompt}</sub>
</td>`;
}

// Keep page boundaries identical across languages and leave room below GitHub's 1 MiB limit.
const pageFor = index => ['README', 'SCENES', 'GAMES'][index] ?? 'MORE';
const pageSize = 2100;
const sections = groups.map(([key, id], index) => {
  const items = videos.filter(v => v.category === key).sort((a,b) => b.metrics.likes - a.metrics.likes);
  const pages = Array.from({ length: Math.ceil(items.length / pageSize) }, (_, i) =>
    i === 0 ? pageFor(index) : id.toUpperCase() + '-' + (i + 1));
  return { index, id, items, pages };
});
function writeGallery(t, page) {
  const { original, paraphrased } = data.prompt_source_counts;
  const nav = groups.map(([key, id], index) => {
    const file = pageFor(index) === page ? '' : pageFile(t, pageFor(index));
    return link(file + '#' + id, t.groups[index] + ' ' + data.categories[key]);
  }).join(' · ');
  const out = [`<div align="center">
<h1>${esc(t.heading)}</h1>
<img alt="Videos" src="https://img.shields.io/badge/Videos-${data.count}-18181b">
<img alt="Original prompt text" src="https://img.shields.io/badge/Original_text-${original}-00796b">
<img alt="Paraphrases" src="https://img.shields.io/badge/Paraphrases-${paraphrased}-b45309">
<p>${switcher('', page)}</p>
<p><a href="https://www.goenhance.ai/">GoEnhance AI</a></p>
</div>`,
    t.intro, nav];
  for (const { index, id, items: all, pages } of sections) {
    const part = pages.indexOf(page);
    if (part < 0) continue;
    const items = all.slice(part * pageSize, (part + 1) * pageSize);
    const pager = pages.map((name, i) => name === page ? String(i + 1)
      : link(pageFile(t, name) + '#' + id, String(i + 1))).join(' · ');
    const rows = [];
    for (let i = 0; i < items.length; i += 3) {
      rows.push('<tr>\n' + items.slice(i, i + 3).map(v => card(v, t)).join('\n') + '\n</tr>');
    }
    out.push(`<a id="${id}"></a>\n\n## ${t.groups[index]} (${all.length})`);
    if (pages.length > 1) out.push(pager);
    out.push(`<table>\n${rows.join('\n')}\n</table>`);
    if (pages.length > 1) out.push(pager);
  }
  out.push(nav, t.footer, 'X · ' + data.collected_at_taipei);
  const content = out.join('\n\n') + '\n';
  const file = pageFile(t, page);
  assert(Buffer.byteLength(content) < 1024 * 1024, file);
  writeFileSync(file, content);
}

for (const t of locales) {
  for (const page of new Set(sections.flatMap(section => section.pages))) writeGallery(t, page);
}
