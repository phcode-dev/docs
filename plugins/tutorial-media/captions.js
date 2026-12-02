// Tutorial VTT files contain plain-text on-screen instructions, one step per cue.
function readCaptionCues(contents, filename) {
  const [header, ...blocks] = contents.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim().split(/\n[ \t]*\n/);
  if (!/^WEBVTT(?:[ \t\n]|$)/.test(header)) throw new Error(`Missing WEBVTT header in ${filename}`);
  const timing = /^((?:\d{2,}:)?[0-5]\d:[0-5]\d\.\d{3})[ \t]+-->[ \t]+((?:\d{2,}:)?[0-5]\d:[0-5]\d\.\d{3})(?:[ \t].*)?$/;
  const seconds = stamp => stamp.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  const cues = [];
  for (const block of blocks) {
    if (/^(?:NOTE|STYLE|REGION)(?:[ \t\n]|$)/.test(block)) continue;
    const lines = block.split('\n');
    const timestampLine = lines[0].includes('-->') ? 0 : 1; // The cue identifier is optional.
    const match = timing.exec(lines[timestampLine]);
    const text = lines.slice(timestampLine + 1).join(' ').trim();
    if (!match || !text) throw new Error(`Invalid caption cue ${cues.length + 1} in ${filename}`);
    // The ordered transcript supplies the step numbers already present in some older captions.
    const prefix = `${cues.length + 1}. `;
    cues.push({start: seconds(match[1]), end: seconds(match[2]), text: text.startsWith(prefix) ? text.slice(prefix.length) : text});
  }
  if (!cues.length) throw new Error(`No caption cues in ${filename}`);
  return cues;
}

module.exports = {readCaptionCues};
