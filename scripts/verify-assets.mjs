import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.join(process.cwd(),'www');
const q=path.join(root,'quran'); const qfiles=(await fs.readdir(q)).filter(x=>/^\d+\.json$/.test(x));
const expectedAyahs=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
if(qfiles.length!==114)throw Error(`Expected 114 bundled Quran surahs, found ${qfiles.length}`);
let total=0;for(let id=1;id<=114;id++){const d=JSON.parse(await fs.readFile(path.join(q,`${id}.json`),'utf8'));if(d.id!==id||d.edition!=='ara-quranqaloon'||!Array.isArray(d.verses)||d.verses.length!==expectedAyahs[id-1]||d.verses.some((v,i)=>v.id!==i+1||typeof v.text!=='string'||!v.text.trim()))throw Error(`Invalid Quran data or ayah count in surah ${id}`);total+=d.verses.length;}
const a=path.join(root,'adhan');const expected=['ali_mala.mp3','muhammad_raml.mp3','faruq_hadrawe.mp3','assem_bukhrare.mp3','madani.mp3'];let bytes=0;for(const f of expected){const b=await fs.readFile(path.join(a,f));if(b.length<20000||!(b.subarray(0,3).toString()==='ID3'||b[0]===255))throw Error(`Invalid/missing adhan ${f}`);bytes+=b.length;}
console.log(`ASSET_CHECK_OK: 114 surahs / ${total} verses structurally checked; ${expected.length} MP3 files / ${bytes} bytes validated.`);
