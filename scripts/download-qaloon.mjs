import fs from 'node:fs/promises';
import path from 'node:path';
const names = ['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
const dir=path.join(process.cwd(),'www','quran'); await fs.mkdir(dir,{recursive:true});
for(let id=1;id<=114;id++){
 const dest=path.join(dir,`${id}.json`);
 try{const s=await fs.stat(dest);if(s.size>1000){console.log(`cached ${id}/114`);continue}}catch{}
 let error;
 for(const suffix of ['.json','.min.json']){
  const url=`https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranqaloon/${id}${suffix}`;
  try{const r=await fetch(url);if(!r.ok)throw Error(`HTTP ${r.status}`);const j=await r.json();const rows=Array.isArray(j.chapter)?j.chapter:Array.isArray(j.verses)?j.verses:[];
   if(!rows.length||rows.some((a,i)=>!a.text||Number(a.verse)!==i+1))throw Error('Invalid or non-sequential ayah data');
   const data={id,name:names[id-1],verses:rows.map(a=>({id:Number(a.verse),text:String(a.text)})),edition:'ara-quranqaloon',source:'fawazahmed0/quran-api'};
   await fs.writeFile(dest,JSON.stringify(data)); console.log(`downloaded ${id}/114 (${rows.length} ayahs)`); error=null;break;
  }catch(e){error=e}
 }
 if(error)throw new Error(`Failed Qaloon surah ${id}: ${error.message}`);
}
const files=await fs.readdir(dir);if(files.filter(x=>/^\d+\.json$/.test(x)).length!==114)throw Error('Qaloon corpus incomplete');
console.log('QALON_CORPUS_OK: 114 surahs bundled for offline first launch.');
