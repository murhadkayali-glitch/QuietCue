(()=>{
'use strict';
const $=id=>document.getElementById(id);
const text={
 quality:['إعداد التصوير المطلوب','Capture request'],
 lite:['خفيف · 640×480 · 30 إطارًا/ث','Lite · 640×480 · 30 fps'],
 auto:['تلقائي حسب الكاميرا','Camera default'],
 dark:['زد الإضاءة أمامك','Add light in front of you'],bright:['خفّف الضوء المباشر','Reduce glare'],
 center:['واجه الكاميرا في وسط الصورة','Face the camera and center yourself'],
 further:['ابتعد قليلًا','Move back a little'],closer:['اقترب قليلًا','Move a little closer'],
 steady:['خفّف حركة الرأس','Keep your head still'],adjusting:['جارٍ ضبط الكاميرا','Camera adjusting'],
 lowRate:['بطء التصوير · زد الإضاءة','Slow frames · add light'],
 server:['S6 · أبلغت مكتبة Presage عن خطأ في الخدمة. أوقف المحاولات مؤقتًا.','S6 · The SDK reported a server error. Pause attempts for now.'],
 support:['عرض مسودة لدعم Presage','Show Presage support draft'],
 noSend:['راجع النص وانسخه إذا رغبت. لا يُرسل شيء تلقائيًا. لا تضف مفتاحك.','Review and copy this text if useful. No message is sent automatically. Never add your API key.'],
 copy:['نسخ النص','Copy text'],copied:['تم النسخ','Copied'],manualCopy:['حدّد النص وانسخه','Select and copy the text'],
 cameraReport:['ملخّص تجربة الكاميرا','Camera session recap'],
 simReport:['ملخّص المحاكاة · بلا كاميرا','Simulation recap · no camera'],
 autoTurns:['انتقالات تلقائية','Automatic changes'],manualTurns:['انتقالات يدوية','Manual changes'],
 firstTurn:['أول انتقال تلقائي من بدء الجلسة','First automatic change from session start'],
 clearReport:['مسح الملخّص','Clear recap'],
 trySim:['تدرّب على توقيت الوقفات هنا. تتطلب تجربة الكاميرا الحقيقية تشغيل النسخة المحلية.','Practise pause timing here. Use the local camera mode to check real speech motion.'],
 verify:['تقدّم النص تلقائيًا. إن سجّلت العرض، راجع لحظة الانتقال في الفيديو قبل حفظه. يبدأ توقيت الفيديو عند وصول الإشارة.','A pause advanced the script. If you recorded a clip, verify the transition before saving. Video time starts with the first signal.'],
 noTurn:['لم ينتقل النص تلقائيًا. ابدأ من السطر الأول، واقرأ لأكثر من ثانية ثم توقّف ثانيتين عند الإعداد الافتراضي.','No automatic change. Start at the first line, speak for over a second, then pause for two at the default setting.'],
 oneCue:['اختر نصًا من سطرين أو أكثر لاختبار الانتقال التلقائي.','Try at least two lines to test automatic changes.'],
 sparse:['الإشارة متقطّعة. حسّن الإضاءة وأغلق تطبيقات الفيديو الأخرى ثم جرّب مجدّدًا.','Signal updates are too far apart. Improve the lighting and close other video apps before retrying.'],
 chooseDevice:['الكاميرا حسب ترتيب الأجهزة','Camera by device order'],
 defaultDevice:['الكاميرا الافتراضية','System default'],
 nthDevice:['كاميرا رقم ','Camera '],
 optIn:['اختياري · سجّل عرضًا محليًا للنص ومؤشّر الكلام وتغيّر السطور بلا صوت أو وجه. ستظهر معاينة للحفظ بعد الإيقاف. تجنّب النصوص الخاصة.','Optional · Record a local clip of the cues, speech signal and line changes. No audio or face. Review it after stopping. Do not use private text.'],
 clipOn:['التسجيل جارٍ للعرض أدناه فقط. أوقف الجلسة لإتاحة الحفظ.','Recording this view only. Stop the session to review.'],
 clipReady:['راجع الفيديو قبل حفظه. لا يُرفع تلقائيًا وسيفقد عند إغلاق الصفحة أو بدء تسجيل جديد.','Review this clip. It stays local until you save it. Closing this page or starting another capture discards it.'],
 clipFailed:['تعذّر تسجيل العرض في هذا المتصفح. استخدم إصدارًا حديثًا من كروم أو إيدج.','Clip capture failed. Try a current version of Chrome or Edge.'],
 download:['حفظ الفيديو','Save video'],discard:['حذف المعاينة','Discard preview'],
 auth:['تعذّر التحقق من المفتاح. راجعه محليًا ولا تشاركه.','Authentication failed. Check your key privately.'],
 quota:['نفد رصيد التجربة. توقّف هنا ولا تبدأ اشتراكًا مدفوعًا.','Trial credit exhausted. Stop here without upgrading.'],
 network:['S5 · أبلغت مكتبة Presage عن خطأ اتصال. راجع مسودة الدعم أدناه قبل أي محاولة أخرى.','S5 · The SDK reported a network error. Review the support draft below before retrying.'],
 device:['S7 · تعذّر فتح الكاميرا. تحقّق من الإذن وأغلق برامج الفيديو، ثم اختر «تلقائي حسب الكاميرا» إذا كان الوضع الخفيف غير مدعوم.','S7 · Camera unavailable. Check permissions, close video apps and try Camera default if Lite is unsupported.'],
 metric:['المفتاح غير مخوّل لإشارة الكلام. لا تدفع رسومًا.','This key cannot access TALKING. Do not purchase an upgrade.'],
 light:['S14 · توقّف القياس بسبب استمرار انخفاض معدل الإطارات. حسّن الإضاءة وأغلق التطبيقات الأخرى.','S14 · Sustained low frame rate. Improve lighting and close other apps.'],
 package:['تعذّر تحميل مكتبة الكاميرا. فك ضغط المجلد بالكامل واستخدم النظام المدعوم.','Could not load the SDK. Extract the whole folder on a supported computer.'],
 title:['تدرّب على الإلقاء بإيقاعك','Rehearse at your own pace'],
 desc:['جرّب كيف تنتقل الجملة عند التوقف عن الكلام.','See the next line arrive when the speaker pauses.'],
 edit:['حرّر النص','Edit script'], focus:['وضع التركيز','Focus mode'], leave:['خروج من التركيز','Exit focus'],stop:['إيقاف','Stop'],
 next:['التالي','UP NEXT'],last:['الجملة الأخيرة','Final line'],done:['اكتمل التدريب','Rehearsal complete'],again:['أعد التدريب','Rehearse again'],
 play:['شغّل المحاكاة','Play simulation'],cam:['وضع الكاميرا','Camera mode'],live:['SmartSpectra · كاميرا نشطة','SmartSpectra · camera on'],
 off:['الكاميرا متوقفة','Camera off'],demo:['محاكاة بلا كاميرا','Simulation · camera off'],busy:['بدء الكاميرا','Starting camera'],
 wait:['الوقفة بين الجمل','Pause length'],tip:['تُتجاهل الوقفات القصيرة. يمكنك التنقل يدويًا بالسهمين.','Short pauses are ignored. Arrow keys also change lines.'],
 privacy:['بلا ميكروفون أو تسجيل لصور الكاميرا','No microphone or camera footage'],how:['كيف يعمل؟','How it works'],
 back:['الجملة السابقة','Previous line'],forward:['الجملة التالية','Next line'],reset:['من البداية','Reset'],
 smaller:['تصغير الخط','Smaller text'],larger:['تكبير الخط','Larger text'],
 ready:['بانتظار الكلام','Waiting'],speech:['بداية كلام','Starting'],armed:['حركة كلام','Speaking'],pause:['وقفة','Pausing'],
 lost:['إشارة غير ثابتة','No clear signal'],hold:['مهلة الانتقال','Pause gate'],idle:['جاهز للتجربة','Ready to try'],finish:['تمّ','Complete'],
 editorHelp:['اكتب جملة قصيرة في كل سطر، حتى ٤٠ سطرًا. يظهر النص في الفيديو إذا اخترت التسجيل. تجنّب المعلومات الخاصة.','One short cue per line, up to 40. Video clips include your cues. Omit private details.'],
 invalid:['استخدم من سطر واحد إلى ٤٠ سطرًا، بحد أقصى ١٢٠ حرفًا للسطر.','Use 1–40 cues, each no longer than 120 characters.'],
 cancel:['إلغاء','Cancel'],apply:['استخدم النص','Use script'],close:['إغلاق','Close'],
 manualA:['تُحاكي النسخة التجريبية نمطًا من الكلام والوقفات بلا تصوير. ابدأ المحاكاة، ثم غيّر طول الوقفة. يُظهر الشريط الأخضر حركة كلام والبرتقالي سكونًا.','The offline simulation replays speech and rest without a camera. Start it and adjust the pause length. Green bars indicate speaking and orange bars indicate stillness.'],
 manualB:['في النسخة الحية يقدّر البرنامج حركة الكلام بصريًا. اقرأ جملة قصيرة ثم توقّف. بعد نحو ٠٫٧ ثانية من حركة الكلام، تنقلك وقفة كافية جملة واحدة. لا يفهم الكلمات، وقد يخطئ مع تغيّر الإضاءة أو حركات الفم.','Live mode estimates speech visually. Say a short line, then pause. After about 0.7 seconds of speech motion, a sustained pause advances one cue. It cannot recognize words. Lighting or other mouth movements can cause mistakes.'],
 manualC:['استخدم السهمين للتصحيح. يوقف زر المسافة الجلسة. للخروج من وضع التركيز اضغط زر الخروج أو Esc. إذا غادرت الصفحة أثناء البث، تُوقَف الجلسة.','Use arrows to correct a cue. Space stops playback. Exit focus with Escape. Hiding this tab stops the camera session.'],
 desktop:['هذه معاينة مستقلة. جرّب المحاكاة الآن. للتشغيل بالكاميرا استخرج حزمة QuietCue على حاسوب شخصي وشغّلها محليًا بعد قراءة التعليمات. لا تُدخل أي مفتاح في ملف المعاينة.','This standalone preview uses simulation only. For the camera, extract the QuietCue package on a personal computer and follow the local setup instructions. Never enter a key in a preview file.'],
 camTitle:['قبل تشغيل الكاميرا','Before starting the camera'],
 purpose:['للبالغين فقط، وبوجودك وحدك أمام الكاميرا. يقدّر SmartSpectra حركة الكلام بصريًا. لا يطلب التطبيق صوتًا أو نبضًا، ولا يسجّل صور الكاميرا أو يرسل نص الإلقاء.','Adults only. Use the camera alone. SmartSpectra estimates talking visually. This app does not request audio or pulse, record camera images or transmit your script.'],
 external:['معالجة خارجية لا يمكن تعطيلها في وضع الكاميرا','Required external processing in camera mode'],
 processing:['بحسب سياسة بريسيج، تبقى الصور على جهازك وتُرسل قياسات مشتقة تلقائيًا إلى بريسيج في الولايات المتحدة وتُشارك مع أنثروبيك للتحليل. تحتفظ بريسيج بالطلبات والنتائج ما دام الحساب نشطًا، وتحذفها عادة خلال ٦٠ يومًا من إغلاقه. لم تحدد السياسة هل تشمل هذه القياسات مؤشّر الكلام وحده. يمكنك الإلغاء واستخدام المحاكاة بلا إرسال.','Presage says images stay on the device. Derived measurements are sent automatically to Presage in the US and shared with Anthropic for AI analysis. Presage keeps requests and results while the account is active, generally deleting them within 60 days of closure. The policy does not specify which values are sent for speech-only sessions. Cancel for offline simulation.'],
 details:['تفاصيل الاستخدام والحفظ والحذف وشروط التجربة','Usage, retention, deletion and rehearsal terms'],
 retention:['نوقف التقارير الاختيارية فقط. تبقى المصادقة وتسليم النماذج وبيانات الاستخدام والتحليلات فعّالة. تتلقى بريسيج معلومات الجهاز وعنوان الاتصال. قد تحتفظ بسجلات الاستخدام حتى ٣٦٥ يومًا، وبسجلات الأمان والتدقيق حتى سبع سنوات. برنامجنا لا يرسل نص الإلقاء ولا يضيف طلبات نصية للتحليل. لإيقاف الجلسة اضغط إيقاف. لطلب حذف بيانات بريسيج تواصل مع support@presagetech.com.','Optional telemetry is off. Authentication, model delivery, usage records and AI Insights continue. Presage receives device information and IP addresses. Usage may be retained up to 365 days, security and audit logs up to seven years. QuietCue supplies no prompt and does not transmit the rehearsal script. Stop ends the session. Contact support@presagetech.com to request deletion of Presage records.'],
 consentInsights:['أوافق على نقل البيانات ومعالجة القياسات تلقائيًا لدى بريسيج وأنثروبيك كما ورد أعلاه.','I consent to the data transfer and automatic processing by Presage and Anthropic described above.'],
 records:['المفتاح للخادم المحلي في الذاكرة فقط، ويستخدمه المورّد للمصادقة. يُمسح شريط الإشارة عند التوقف. يبقى ملخّص الانتقالات في الصفحة حتى مسحه أو بدء تدريب جديد أو إغلاق الصفحة. إن اخترت التسجيل، يحتفظ الفيديو بالنص وتغيّر الإشارة. تبقى المعاينة حتى حذفها أو بدء تسجيل جديد أو إغلاق الصفحة. احذف النسخة المنزّلة من جهازك إذا رغبت. تجنّب المعلومات الصحية وظهور أي شخص آخر. تتوقف الجلسة بعد ٣ دقائق كحد أقصى.','The key is passed to the local process in memory and used for provider authentication. Stop clears the activity strip. Counts and the first change time stay on this page until you clear them, start again or close the page. Optional clips include cues and signal history. Discard the preview, make another recording or close the page to clear it. Delete downloads separately. No health information or bystanders. Sessions are limited to three minutes.'],
 appterms:['شروط هذه التجربة تحكم التطبيق. يُمنع التشخيص والعلاج والهندسة العكسية. لا يقدم المورّد ضمانًا أو يتحمل مسؤولية بالقدر الذي يسمح به القانون. وجّه الاستفسارات إلى مطوّر نسختك.','These rehearsal terms govern the app. No diagnosis, treatment or reverse engineering. To the extent allowed by law, Presage disclaims warranties and liability. Address app questions to your build provider.'],
 sdkprivacy:['سياسة خصوصية بريسيج','Read the SDK privacy policy'],
 confirm:['عمري ١٨ عامًا أو أكثر، وأنا وحدي وأوافق على ما سبق وعلى تشغيل الكاميرا لهذا التدريب.','I am 18 or older and alone. I accept the above and consent to camera processing for this session.'],
 key:['مفتاح بريسيج الخاص بك على جهازك فقط','Presage key · enter only on your own computer'],consentStart:['أوافق وأبدأ','Agree and start'],
 sdk:['تعذّر بدء الإشارة أو استمرارها. راجع صلاحية المفتاح وإذن الكاميرا والاتصال. لم تُشغّل المحاكاة تلقائيًا.','Live signal unavailable. Check the key, camera permissions and connection. Simulation was not substituted.'],
 multiple:['توقّفت الكاميرا لاكتشاف أكثر من وجه.','Camera stopped because multiple faces were detected.'],
 limit:['انتهت مهلة الدقائق الثلاث. أوقفت الكاميرا.','Camera stopped at the three-minute limit.'],
 hidden:['توقفت الجلسة عند مغادرة الصفحة.','Session stopped because the page was hidden.'],
 frame:['اجلس وحدك في ضوء جيد، واترك وجهك ظاهرًا.','Sit alone in good light with your face in view.'],
 nodata:['لا توجد إشارة مستقرة. توقفت الجلسة. راجع الإضاءة وموقعك أمام الكاميرا.','No reliable signal. Session stopped. Check lighting and framing.']
};
const scripts=[['لكل متحدث إيقاعه الخاص.','أحيانًا أحتاج إلى لحظة لأفكّر.','وعندما أتوقّف بعد جملتي،','تظهر الجملة التالية دون أن ألمس الشاشة.','هكذا أركّز على الفكرة.'],
 ['Every speaker has a different rhythm.','Sometimes I need a moment to think.','When I pause after a line,','the next one appears without a tap.','I can keep my attention on the idea.']];
let lang=0, custom=null, idx=0, scale=1, state='idle', finished=false, started=0, timer=null, source=null, lastGood=0, lastAt=0, waveAt=0, fakeStart=0,controller=null;
const beat=new Beat(), tr=k=>text[k]?.[lang]||'', lines=()=>custom||scripts[lang], clock=n=>String(n).padStart(2,'0');
const bars=Array.from({length:48},()=>$('bars').appendChild(document.createElement('b')));
const live=()=>state==='live'||state==='loading';
let wantClip=false, autoSteps=0, manualSteps=0, firstAuto=null;
let lastSample=null, slowGaps=0, slowHint=false, received=false;
function clearReport(){
  $('summary').hidden=true;
  for(const id of ['autoCount','manualCount','firstTime','reportTitle','feedback'])$(id).textContent='';
  firstAuto=null;autoSteps=manualSteps=0;received=false;slowHint=false;lastSample=null;slowGaps=0;
}
function report(wasLive){
  if(wasLive&&!received)return;
  $('reportTitle').textContent=tr(wasLive?'cameraReport':'simReport');
  $('autoCount').textContent=String(autoSteps);$('manualCount').textContent=String(manualSteps);
  $('firstTime').textContent=firstAuto===null?'—':clock(Math.floor(firstAuto/60))+':'+clock(firstAuto%60);
  $('feedback').textContent=tr(lines().length<2?'oneCue':!wasLive?'trySim':autoSteps?'verify':slowHint?'sparse':'noTurn');
  $('summary').hidden=false;
}
$('forget').onclick=()=>{clearReport();$('play').focus()};
const clip=makeClipView($('onlyCues'),(url,ext)=>{
  $('clipTools').hidden=false;$('clipTools').classList.add('saved');
  $('clipHeading').dataset.t='clipReady';$('clipHeading').textContent=tr('clipReady');
  $('onlyCues').hidden=true;
  $('watch').src=url;
  $('download').href=url;$('download').download='QuietCue_Live.'+ext;
  $('review').hidden=false;
  $('camera').disabled=state!=='idle';
  focusMode(false);
  if(!document.hidden&&$('notice').hidden)$('summary').scrollIntoView({block:'nearest'});
},()=>{wantClip=false;$('clipTools').hidden=true;note('clipFailed');$('camera').disabled=state!=='idle'});
function discard(){
  if(clip.active())return;
  $('watch').pause();$('watch').removeAttribute('src');$('watch').load();
  $('download').removeAttribute('href');$('review').hidden=true;
  $('clipTools').hidden=true;$('clipTools').classList.remove('saved');
  $('onlyCues').hidden=true;clip.clear();
}
function snapshot(){
  return {autoSteps,manualSteps,cue:lines()[idx],index:idx,total:lines().length,delay:beat.delay,signal:source,
    fraction:beat.fraction(),armed:beat.phase==='armed',ended:finished}
}
function clipTick(){
  if(state!=='live'||!wantClip)return;
  if(!clip.active()){
    discard();
    $('onlyCues').hidden=false;
    $('clipTools').hidden=false;
    $('clipHeading').dataset.t='clipOn';$('clipHeading').textContent=tr('clipOn');
    if(!clip.start(snapshot())){wantClip=false;$('clipTools').hidden=true;note('clipFailed');return}
  }
  clip.update(snapshot());
}
$('discard').onclick=discard;
let cameraTip='',attemptTime='',requestMode='';
function supportDraft(reason){
  $('helpDesk').hidden=true;$('helpDesk').open=false;
  $('ticket').textContent='';$('copy').textContent=tr('copy');
  if(!['network','server','light'].includes(reason))return;
  const code=({network:'5 (network)',server:'6 (server)',light:'14 (sustained low frame rate)'})[reason];
  $('ticket').textContent=[
    'Subject: SmartSpectra 3.5.0 on Windows x64 | error '+code,
    '', 'Hello Presage Support,','',
    'My QuietCue application uses the Node SDK 3.5.0 on Windows x64 with Node 24.24.0. I request only TALKING and have disabled optional telemetry.',
    'Camera session request at '+attemptTime+' (UTC).',
    'Requested capture settings: '+requestMode+'. Actual capture rate is unknown.',
    'SDK error: '+code+'. Stable TALKING data before failure: '+(received?'yes':'no')+'.',
    '', 'Can you check authorization for TALKING and the camera requirements for this SDK version? What supported Windows settings or non-sensitive diagnostics would you recommend?',
    '', 'Thank you.'
  ].join('\n');
  $('helpDesk').hidden=false
}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('ticket').textContent);$('copy').textContent=tr('copied')}catch{$('copy').textContent=tr('manualCopy')}};
function note(k){$('notice').textContent=k?tr(k):'';$('notice').hidden=!k}
function paint(){
  $('source').textContent=tr(state==='loading'?'busy':state==='live'?'live':state==='sim'?'demo':'off');
  $('stage').classList.toggle('live',live());
  $('playText').textContent=tr(state!=='idle'?'stop':finished?'again':'play');
  $('play').classList.toggle('busy',state!=='idle');
  $('camText').textContent=tr('cam');
  $('camera').disabled=state!=='idle'||clip.active();
  $('stopFocus').hidden=state==='idle';
  $('cue').textContent=lines()[idx];
  $('cue').classList.toggle('long',lines()[idx].length>64);
  $('lineCount').textContent=clock(idx+1)+' / '+clock(lines().length);
  $('ahead').textContent=finished?tr('done'):lines()[idx+1]||tr('last');
  $('ahead').previousElementSibling.hidden=finished||!lines()[idx+1];
  $('track').replaceChildren(...lines().map((_,i)=>{const a=document.createElement('span');a.className=i===idx?'now':i<idx?'past':'';return a}));
  $('back').disabled=idx===0;
  $('forward').disabled=idx===lines().length-1;
  $('delay').textContent=(beat.delay/1000).toFixed(2)+' s';
  $('lang').textContent=lang?'العربية':'English';
  $('lang').lang=lang?'ar':'en';
  $('script').ariaLabel=tr('edit');
  $('focus').ariaLabel=tr('focus');
  meter();
}
function put(id,s){const el=$(id);if(el.textContent!==s)el.textContent=s}
function meter(){
  if(state==='live') put('source','SmartSpectra · TALKING '+(source==null?'—':source?'1':'0'));
  put('signal',tr(finished?'finish':state==='idle'?'idle':cameraTip||beat.phase));
  put('progressText',beat.phase==='pause'?(beat.fraction()*100).toFixed(0)+'%':tr('hold'));
  const fill=Math.round(beat.fraction()*100)+'%';if($('fill').style.width!==fill)$('fill').style.width=fill;
}
function locale(){
  $('cameraIndex').length=1;
  for(let i=0;i<8;i++)$('cameraIndex').add(new Option(tr('nthDevice')+(i+1),String(i)));
  document.documentElement.lang=lang?'en':'ar';document.documentElement.dir=lang?'ltr':'rtl';
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  document.querySelectorAll('[data-label]').forEach(el=>{el.ariaLabel=tr(el.dataset.label);el.title=tr(el.dataset.label)});
  $('desc').textContent=tr('desc');paint();
}
function clearWave(){bars.forEach(a=>a.className='');source=null;waveAt=0}
function stop(reason){
  const wasRunning=state!=='idle';
  if(document.body.classList.contains('focus'))focusMode(false);
  if(wasRunning)report(live());
  cameraTip='';supportDraft(reason);
  if(clip.active()){clip.update(snapshot());clip.stop()}
  wantClip=false;
  const was=live();state='idle';clearInterval(timer);timer=null;
  if(was){controller?.abort();controller=null}
  beat.reset();clearWave();paint();note(reason);
  if(wasRunning&&!document.hidden){
    if(reason)$('notice').scrollIntoView({block:'nearest'});
    else if(!$('summary').hidden)$('summary').scrollIntoView({block:'nearest'});
  }
}
function goto(n,byPause=false){
  const dest=Math.max(0,Math.min(n,lines().length-1));
  if((state==='live'||state==='sim'||state==='loading') && dest!==idx){
    if(byPause){
      if(firstAuto===null)firstAuto=Math.floor((performance.now()-started)/1000);
      autoSteps++;
    }else manualSteps++;
  }
  idx=dest;finished=false;beat.reset();fakeStart=performance.now();paint();
}
function tick(ms,signal,good){
  source=good?signal:null; lastAt=performance.now();if(good)lastGood=lastAt;
  if(beat.sample(ms,signal,good)){
    if(idx===lines().length-1){finished=true;stop();return}
    goto(idx+1,true)
  }
  meter();
}
function frame(){
  const now=performance.now(),elapsed=(now-started)/1000;
  put('clock',clock(Math.floor(elapsed/60))+':'+clock(Math.floor(elapsed%60)));
  if(state==='sim'){
    const t=now-fakeStart;
    // A very short hesitation mid-cue must never turn the page.
    tick(now,t>380&&(t<1250||(t>1490&&t<2600+(idx%3)*220)),true)
  }else if(live()){
    if(now-lastGood>25000)return stop('nodata');
    if(now-lastAt>550){beat.sample(now,null,false);source=null;meter()}
  }
  clipTick();
  if(now-waveAt>=150&&state!=='idle'){
    waveAt=now;
    bars.forEach((b,i)=>{
      const val=bars[i+1]?.className||(i===bars.length-1&&source!==null?(source?'talk':'silent'):'');
      if(b.className!==val)b.className=val
    });
  }
}
function begin(kind){
  cameraTip='';supportDraft();
  clearReport();
  if(finished)idx=0;finished=false;state=kind;beat.reset();clearWave();note();started=lastAt=lastGood=fakeStart=performance.now();
  $('clock').textContent='00:00';timer=setInterval(frame,80);paint();
}
function play(){if(state!=='idle')stop();else begin('sim')}
function reset(){stop();clearReport();goto(0);$('clock').textContent='00:00'}
function message(data){
  if(data.state==='heartbeat')return;
  if(data.state==='end'){stop(data.cause==='stop'?null:['multiple','limit','auth','quota','network','server','device','metric','light','package'].includes(data.cause)?data.cause:'sdk');return}
  const ok=data.state==='yes'||data.state==='no';
  cameraTip=ok?'':data.tip||'lost';
  if(ok&&state!=='live'){state='live';note();paint()}
  if(ok){
    received=true;
    if(lastSample!==null&&data.ms-lastSample>420)slowGaps++;else slowGaps=0;
    lastSample=data.ms;
    if(slowGaps===3){slowHint=true;note('sparse')}
  }else{lastSample=null;slowGaps=0}
  tick(data.ms,data.state==='yes',ok);
}
async function camera(){
  if(!window.bridgeToken||!$('agree').checked||!$('insights').checked||!$('key').value.trim()||state!=='idle')return;
  wantClip=clip.enabled&&$('record').checked;
  $('watch').pause();
  const pick=$('cameraIndex').value;
  const profile=$('profile').value;
  attemptTime=new Date().toISOString();requestMode=profile==='auto'?'camera default':'640x480 at 30 fps';
  const body=JSON.stringify({...(profile==='auto'?{profile}:{}),consent:true,insightsConsent:true,key:$('key').value.trim(),...(pick===''?{}:{cameraIndex:Number(pick)})});
  $('key').value='';$('permission').close();begin('loading');note('frame');
  const handle=controller=new AbortController();
  try{
    const r=await fetch('/session',{method:'POST',headers:{'content-type':'application/json','x-quietcue':window.bridgeToken},body,signal:handle.signal,cache:'no-store'});
    if(!r.ok)throw Error();
    const reader=r.body.getReader(),decoder=new TextDecoder();let chunk='';
    while(!handle.signal.aborted){
      const {value,done}=await reader.read(); if(done)break;
      chunk+=decoder.decode(value,{stream:true});const lines=chunk.split('\n');chunk=lines.pop();
      for(const line of lines){if(handle.signal.aborted)return; if(line)message(JSON.parse(line))}
    }
  }catch{}finally{if(controller===handle)stop('sdk')}
}
$('lang').onclick=()=>{reset();lang=1-lang;locale()};
$('play').onclick=play;$('back').onclick=()=>goto(idx-1);$('forward').onclick=()=>goto(idx+1);$('reset').onclick=reset;
$('camera').onclick=()=>{$('fullNotice').open=false;$('key').value='';$('agree').checked=$('insights').checked=false;$('connect').disabled=true;$('record').checked=false;$('record').disabled=!clip.enabled;if(!clip.enabled)$('clipLabel').textContent=tr('clipFailed');$('requireDesktop').hidden=!!window.bridgeToken;$('consentUI').hidden=!window.bridgeToken;$('permission').showModal();$('permission').scrollTop=0};
$('permission').onclose=()=>{$('record').checked=false;$('key').value='';$('agree').checked=false;$('insights').checked=false;$('connect').disabled=true};
$('agree').onchange=$('insights').onchange=$('key').oninput=()=>{$('connect').disabled=!$('agree').checked||!$('insights').checked||!$('key').value.trim()};
$('connect').onclick=camera;
$('info').onclick=()=>{if(state!=='idle')stop();$('manual').showModal()};
$('edit').onclick=()=>{stop();$('script').value=lines().join('\n');$('editNotice').textContent='';$('editor').showModal()};
$('scriptForm').onsubmit=e=>{
  e.preventDefault();
  const arr=$('script').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(!arr.length||arr.length>40||arr.some(x=>Array.from(x).length>120)){$('editNotice').textContent=tr('invalid');return}
  custom=arr;$('editor').close();reset();
};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function focusMode(on){
  document.body.classList.toggle('focus',on);
  document.querySelectorAll('header, .heading,.tools,.settings,footer,#notice,#helpDesk,#summary,#clipTools').forEach(x=>x.inert=on);
  if(on)$('leave').focus();else $('focus').focus();
}
$('focus').onclick=()=>focusMode(true);$('leave').onclick=()=>focusMode(false);$('stopFocus').onclick=()=>stop();
for(const [k,d] of [['larger',.1],['smaller',-.1]]) $(k).onclick=()=>{
  scale=Math.max(.7,Math.min(1.6,scale+d));document.documentElement.style.setProperty('--sz',scale);
};
$('sensitivity').oninput=e=>{beat.delay=Number(e.target.value);beat.reset();fakeStart=performance.now();paint()};
document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.target.closest('input,textarea,video,a,select,[contenteditable]')||e.repeat||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.code==='Escape')focusMode(false);
  if(e.code==='Space'&&(state!=='idle'||e.target.tagName!=='BUTTON')){e.preventDefault();play()}
  if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();goto(idx+((e.code==='ArrowRight')===!!lang?1:-1))}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state!=='idle')stop('hidden')});
window.addEventListener('pagehide',()=>{if(state!=='idle')stop();discard();clearReport();$('key').value='';$('agree').checked=false;$('insights').checked=false;$('connect').disabled=true});
locale();
})();
