import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const voices = [
  ['ali_mala.mp3', 'Ali_Ibn_Ahmad_Mala_HQ.mp3'],
  ['muhammad_raml.mp3', 'Muhammad_Khaleel_Raml_-_Al_Haram_Al_Maki_(محمد_خليل_رمل_-_الحرم_المكي).mp3'],
  ['faruq_hadrawe.mp3', 'Faruq_Abdul_Rahman_Hadrawe_-_Al_Haram_Al_Maki_(فاروق_عبدالرحمن_حضراوي_-_الحرم_المكي).mp3'],
  ['assem_bukhrare.mp3', 'Assem_Bukhrare_-_Al_Haram_Al_Maki_(عاصم_بخراري_-_الحرم_المكي).mp3'],
  ['madani.mp3', 'Adhan_Al_Haram_Al_Madani_-_Al_Madinah_1_(أذان_الحرم_المدني_-_المدينة_المنورة).mp3'],
];

const target = path.join(__dirname, '..', 'www', 'adhan');
const base = 'https://cdn.jsdelivr.net/gh/Kiwifu/adhan-mp3@main/';
await fs.mkdir(target, { recursive: true });
for (const [output, source] of voices) {
  const destination = path.join(target, output);
  try {
    const existing = await fs.stat(destination);
    if (existing.size > 20000) {
      console.log(`Using bundled ${output} (${existing.size} bytes)`);
      continue;
    }
  } catch {}
  const url = base + encodeURIComponent(source).replaceAll('%2F', '/');
  const response = await fetch(url, { redirect: 'follow' });
  if (!response.ok) throw new Error(`Could not download ${source}: HTTP ${response.status}`);
  const data = Buffer.from(await response.arrayBuffer());
  if (data.length < 20000 || !(data.subarray(0, 3).toString() === 'ID3' || data[0] === 0xff)) {
    throw new Error(`Invalid or incomplete MP3 file: ${source} (${data.length} bytes)`);
  }
  await fs.writeFile(destination, data);
  console.log(`Downloaded ${output} (${data.length} bytes)`);
}
