/* Phase 4 — 55 neurological syndromes. Each text field: [English, Telugu, Kannada]. */
window.SYN_CATS = [
  ['bv', ['Brainstem & Vascular', 'బ్రెయిన్‌స్టెమ్ & రక్తనాళాలు', 'ಬ್ರೈನ್‌ಸ್ಟೆಮ್ ಮತ್ತು ರಕ್ತನಾಳ']],
  ['sc', ['Spinal Cord', 'వెన్నుపాము', 'ಬೆನ್ನುಹುರಿ']],
  ['cn', ['Cranial Nerve & Eye', 'కపాల నరాలు & కన్ను', 'ಕಪಾಲ ನರ ಮತ್ತು ಕಣ್ಣು']],
  ['pn', ['Peripheral Nerve & Neuromuscular', 'పరిధీయ నరాలు & కండరాలు', 'ಬಾಹ್ಯ ನರ ಮತ್ತು ಸ್ನಾಯು']],
  ['ep', ['Epilepsy & Pediatric', 'ఎపిలెప్సీ & పిల్లలు', 'ಎಪಿಲೆಪ್ಸಿ ಮತ್ತು ಮಕ್ಕಳು']],
  ['cm', ['Cortical, Memory & Movement', 'కార్టెక్స్, జ్ఞాపకం & కదలిక', 'ಕಾರ್ಟೆಕ್ಸ್, ನೆನಪು ಮತ್ತು ಚಲನೆ']],
  ['au', ['Autonomic & Acute Neuro', 'స్వయంచాలిత & అత్యవసర న్యూరో', 'ಸ್ವಯಂಚಾಲಿತ ಮತ್ತು ತುರ್ತು ನ್ಯೂರೋ']]
];
window.SYN_FIELDS = [['site', ['Lesion site', 'సమస్య ఉన్న చోటు', 'ಸಮಸ್ಯೆಯ ಸ್ಥಳ']], ['path', ['Tracts / nerves affected', 'ప్రభావిత మార్గాలు / నరాలు', 'ಪರಿಣಾಮಿತ ಮಾರ್ಗ / ನರಗಳು']], ['triad', ['Classic features', 'ముఖ్య లక్షణాలు', 'ಮುಖ್ಯ ಲಕ್ಷಣಗಳು']], ['red', ['Red flags', 'ప్రమాద సంకేతాలు', 'ಅಪಾಯದ ಸೂಚನೆಗಳು']], ['work', ['Standard hospital workup', 'ఆసుపత్రిలో సాధారణ పరీక్షలు', 'ಆಸ್ಪತ್ರೆಯ ಸಾಮಾನ್ಯ ಪರೀಕ್ಷೆಗಳು']], ['care', ['Supportive care overview', 'సహాయక సంరక్షణ', 'ಬೆಂಬಲ ಆರೈಕೆ']]];
window.SYN = [];
function SY(id, cat, name, site, path, triad, red, work, care) { SYN.push({ id: id, cat: cat, name: name, site: site, path: path, triad: triad, red: red, work: work, care: care }); }
var STROKE_WORK = ['Urgent CT/MRI brain with angiography, ECG, blood sugar, clotting tests', 'అత్యవసర CT/MRI బ్రెయిన్ & యాంజియోగ్రఫీ, ECG, షుగర్, రక్తం గడ్డకట్టే పరీక్షలు', 'ತುರ್ತು CT/MRI ಮೆದುಳು ಮತ್ತು ಆಂಜಿಯೋಗ್ರಫಿ, ECG, ಸಕ್ಕರೆ, ಹೆಪ್ಪುಗಟ್ಟುವ ಪರೀಕ್ಷೆ'];
var STROKE_CARE = ['Stroke-unit care, swallow check before food, early physio and speech therapy', 'స్ట్రోక్ యూనిట్ సంరక్షణ, తినే ముందు మింగే పరీక్ష, త్వరగా ఫిజియో & స్పీచ్ థెరపీ', 'ಸ್ಟ್ರೋಕ್ ಘಟಕ ಆರೈಕೆ, ತಿನ್ನುವ ಮೊದಲು ನುಂಗುವ ಪರೀಕ್ಷೆ, ಬೇಗ ಫಿಸಿಯೋ ಮತ್ತು ಮಾತು ಚಿಕಿತ್ಸೆ'];
var STROKE_RED = ['Sudden onset — call 108; worsening drowsiness or breathing trouble', 'అకస్మాత్తుగా మొదలైతే — 108కు కాల్; మగత పెరగడం లేదా శ్వాస ఇబ్బంది', 'ಹಠಾತ್ ಆರಂಭ — 108ಗೆ ಕರೆ; ಮಂಪರು ಹೆಚ್ಚಳ ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆ'];

/* Brainstem & Vascular */
SY('wallenberg', 'bv', ['Wallenberg (lateral medullary)', 'వాలెన్‌బర్గ్ (పార్శ్వ మెడుల్లా)', 'ವಾಲೆನ್‌ಬರ್ಗ್ (ಪಾರ್ಶ್ವ ಮೆಡುಲ್ಲಾ)'],
  ['Lateral medulla — vertebral or PICA artery', 'మెడుల్లా పక్క భాగం — వెర్టిబ్రల్ / PICA ధమని', 'ಮೆಡುಲ್ಲಾದ ಪಾರ್ಶ್ವ — ವರ್ಟಿಬ್ರಲ್ / PICA ಅಪಧಮನಿ'],
  ['Spinal trigeminal nucleus, spinothalamic tract, nucleus ambiguus, sympathetic fibres, vestibular nuclei', 'ట్రైజెమినల్ న్యూక్లియస్, స్పైనోథాలమిక్ మార్గం, న్యూక్లియస్ ఆంబిగ్యూస్, సింపథెటిక్ ఫైబర్లు, వెస్టిబ్యులర్ న్యూక్లియై', 'ಟ್ರೈಜೆಮಿನಲ್ ನ್ಯೂಕ್ಲಿಯಸ್, ಸ್ಪೈನೋಥಾಲಮಿಕ್ ಮಾರ್ಗ, ನ್ಯೂಕ್ಲಿಯಸ್ ಆಂಬಿಗ್ಯೂಸ್, ಸಿಂಪಥೆಟಿಕ್ ನಾರುಗಳು, ವೆಸ್ಟಿಬ್ಯುಲರ್ ನ್ಯೂಕ್ಲಿಯೈ'],
  ['Same-side face pain loss + opposite-side body pain loss, Horner, hoarse voice/swallowing trouble, vertigo and ataxia', 'అదే వైపు ముఖ నొప్పి స్పర్శ లేకపోవడం + ఎదురు వైపు శరీరం, హార్నర్, గొంతు బొంగురు/మింగడం కష్టం, తల తిరగడం', 'ಅದೇ ಬದಿ ಮುಖದ ನೋವು ಸಂವೇದನೆ ನಷ್ಟ + ಎದುರು ಬದಿ ದೇಹ, ಹಾರ್ನರ್, ಗಂಟಲು ಒರಟು/ನುಂಗಲು ಕಷ್ಟ, ತಲೆ ತಿರುಗುವಿಕೆ'],
  ['Choking on swallowing, neck pain (artery dissection), drowsiness', 'మింగేటప్పుడు పొరబోవడం, మెడ నొప్పి (ధమని చీలిక), మగత', 'ನುಂಗುವಾಗ ಉಸಿರುಗಟ್ಟುವಿಕೆ, ಕುತ್ತಿಗೆ ನೋವು (ಅಪಧಮನಿ ಸೀಳು), ಮಂಪರು'],
  STROKE_WORK, STROKE_CARE);
SY('dejerine', 'bv', ['Dejerine (medial medullary)', 'డెజెరిన్ (మధ్య మెడుల్లా)', 'ಡೆಜೆರಿನ್ (ಮಧ್ಯ ಮೆಡುಲ್ಲಾ)'],
  ['Medial medulla — anterior spinal or vertebral artery', 'మెడుల్లా మధ్య భాగం — యాంటీరియర్ స్పైనల్ / వెర్టిబ్రల్ ధమని', 'ಮೆಡುಲ್ಲಾದ ಮಧ್ಯ — ಆಂಟೀರಿಯರ್ ಸ್ಪೈನಲ್ / ವರ್ಟಿಬ್ರಲ್ ಅಪಧಮನಿ'],
  ['Pyramid (corticospinal), medial lemniscus, hypoglossal nerve (XII)', 'పిరమిడ్ (కార్టికోస్పైనల్), మీడియల్ లెమ్నిస్కస్, హైపోగ్లాసల్ నరం (XII)', 'ಪಿರಮಿಡ್ (ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್), ಮೀಡಿಯಲ್ ಲೆಮ್ನಿಸ್ಕಸ್, ಹೈಪೋಗ್ಲಾಸಲ್ ನರ (XII)'],
  ['Tongue deviates to the lesion side + opposite arm/leg weakness + opposite vibration/position loss', 'నాలుక సమస్య వైపు తిరగడం + ఎదురు వైపు చేయి/కాలు బలహీనత + ఎదురు వైపు కంపన/స్థాన స్పర్శ లేకపోవడం', 'ನಾಲಿಗೆ ಸಮಸ್ಯೆಯ ಬದಿಗೆ ತಿರುಗುವುದು + ಎದುರು ಕೈ/ಕಾಲು ದೌರ್ಬಲ್ಯ + ಎದುರು ಕಂಪನ/ಸ್ಥಾನ ಸಂವೇದನೆ ನಷ್ಟ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('weber', 'bv', ['Weber syndrome', 'వెబర్ సిండ్రోమ్', 'ವೆಬರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Ventral midbrain (cerebral peduncle)', 'మిడ్‌బ్రెయిన్ ముందు భాగం (సెరిబ్రల్ పెడంకిల్)', 'ಮಿಡ್‌ಬ್ರೈನ್ ಮುಂಭಾಗ (ಸೆರೆಬ್ರಲ್ ಪೆಡಂಕಲ್)'],
  ['Oculomotor nerve (III) fascicles, corticospinal tract', 'ఆక్యులోమోటార్ నరం (III), కార్టికోస్పైనల్ మార్గం', 'ಆಕ್ಯುಲೋಮೋಟಾರ್ ನರ (III), ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್ ಮಾರ್ಗ'],
  ['Same-side eye down-and-out with droopy lid and big pupil + opposite-side weakness', 'అదే వైపు కన్ను కిందికి-బయటకు, కనురెప్ప జారడం, పెద్ద కనుపాప + ఎదురు వైపు బలహీనత', 'ಅದೇ ಬದಿ ಕಣ್ಣು ಕೆಳಗೆ-ಹೊರಗೆ, ರೆಪ್ಪೆ ಜೋತು, ದೊಡ್ಡ ಪಾಪೆ + ಎದುರು ಬದಿ ದೌರ್ಬಲ್ಯ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('benedikt', 'bv', ['Benedikt syndrome', 'బెనెడిక్ట్ సిండ్రోమ్', 'ಬೆನೆಡಿಕ್ಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Midbrain tegmentum (red nucleus)', 'మిడ్‌బ్రెయిన్ టెగ్మెంటమ్ (రెడ్ న్యూక్లియస్)', 'ಮಿಡ್‌ಬ್ರೈನ್ ಟೆಗ್ಮೆಂಟಮ್ (ರೆಡ್ ನ್ಯೂಕ್ಲಿಯಸ್)'],
  ['CN III, red nucleus, cerebellar outflow (superior cerebellar peduncle)', 'CN III, రెడ్ న్యూక్లియస్, సెరిబెల్లార్ మార్గం', 'CN III, ರೆಡ್ ನ್ಯೂಕ್ಲಿಯಸ್, ಸೆರೆಬೆಲ್ಲಾರ್ ಮಾರ್ಗ'],
  ['Same-side CN III palsy + opposite-side tremor and clumsiness', 'అదే వైపు CN III పక్షవాతం + ఎదురు వైపు వణుకు, తడబాటు', 'ಅದೇ ಬದಿ CN III ಪಾರ್ಶ್ವವಾಯು + ಎದುರು ಬದಿ ನಡುಕ ಮತ್ತು ತೊದಲಾಟ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('claude', 'bv', ['Claude syndrome', 'క్లాడ్ సిండ్రోమ్', 'ಕ್ಲಾಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['Dorsal midbrain tegmentum', 'మిడ్‌బ్రెయిన్ వెనుక టెగ్మెంటమ్', 'ಮಿಡ್‌ಬ್ರೈನ್ ಹಿಂಭಾಗದ ಟೆಗ್ಮೆಂಟಮ್'],
  ['CN III, superior cerebellar peduncle', 'CN III, సుపీరియర్ సెరిబెల్లార్ పెడంకిల్', 'CN III, ಸುಪೀರಿಯರ್ ಸೆರೆಬೆಲ್ಲಾರ್ ಪೆಡಂಕಲ್'],
  ['Same-side CN III palsy + opposite-side ataxia (no weakness)', 'అదే వైపు CN III పక్షవాతం + ఎదురు వైపు అటాక్సియా (బలహీనత లేదు)', 'ಅದೇ ಬದಿ CN III ಪಾರ್ಶ್ವವಾಯು + ಎದುರು ಬದಿ ಅಟಾಕ್ಸಿಯಾ (ದೌರ್ಬಲ್ಯವಿಲ್ಲ)'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('millard', 'bv', ['Millard-Gubler syndrome', 'మిల్లార్డ్-గుబ్లర్ సిండ్రోమ్', 'ಮಿಲ್ಲಾರ್ಡ್-ಗುಬ್ಲರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Ventral (caudal) pons', 'పాన్స్ ముందు (కింది) భాగం', 'ಪಾನ್ಸ್ ಮುಂಭಾಗ (ಕೆಳ)'],
  ['CN VI, CN VII, corticospinal tract', 'CN VI, CN VII, కార్టికోస్పైనల్ మార్గం', 'CN VI, CN VII, ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್ ಮಾರ್ಗ'],
  ['Same-side eye cannot turn out + same-side face palsy + opposite-side weakness', 'అదే వైపు కన్ను బయటకు తిరగదు + అదే వైపు ముఖ పక్షవాతం + ఎదురు వైపు బలహీనత', 'ಅದೇ ಬದಿ ಕಣ್ಣು ಹೊರಗೆ ತಿರುಗದು + ಅದೇ ಬದಿ ಮುಖ ಪಾರ್ಶ್ವವಾಯು + ಎದುರು ಬದಿ ದೌರ್ಬಲ್ಯ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('foville', 'bv', ['Foville syndrome', 'ఫోవిల్ సిండ్రోమ్', 'ಫೋವಿಲ್ ಸಿಂಡ್ರೋಮ್'],
  ['Dorsal (caudal) pons', 'పాన్స్ వెనుక భాగం', 'ಪಾನ್ಸ್ ಹಿಂಭಾಗ'],
  ['PPRF / CN VI nucleus, CN VII, corticospinal tract', 'PPRF / CN VI న్యూక్లియస్, CN VII, కార్టికోస్పైనల్ మార్గం', 'PPRF / CN VI ನ್ಯೂಕ್ಲಿಯಸ್, CN VII, ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್ ಮಾರ್ಗ'],
  ['Cannot look to the lesion side + same-side face palsy + opposite-side weakness', 'సమస్య వైపు చూడలేరు + అదే వైపు ముఖ పక్షవాతం + ఎదురు వైపు బలహీనత', 'ಸಮಸ್ಯೆಯ ಬದಿಗೆ ನೋಡಲಾಗದು + ಅದೇ ಬದಿ ಮುಖ ಪಾರ್ಶ್ವವಾಯು + ಎದುರು ಬದಿ ದೌರ್ಬಲ್ಯ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('lockedin', 'bv', ['Locked-in syndrome', 'లాక్డ్-ఇన్ సిండ్రోమ్', 'ಲಾಕ್ಡ್-ಇನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Both sides of the ventral pons — basilar artery', 'పాన్స్ ముందు రెండు వైపులా — బేసిలార్ ధమని', 'ಪಾನ್ಸ್ ಮುಂಭಾಗ ಎರಡೂ ಬದಿ — ಬೇಸಿಲಾರ್ ಅಪಧಮನಿ'],
  ['Both corticospinal and corticobulbar tracts', 'రెండు వైపుల కార్టికోస్పైనల్, కార్టికోబల్బార్ మార్గాలు', 'ಎರಡೂ ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್ ಮತ್ತು ಕಾರ್ಟಿಕೋಬಲ್ಬಾರ್ ಮಾರ್ಗ'],
  ['Fully awake but cannot move or speak; only vertical eye movements and blinking remain', 'పూర్తి స్పృహ ఉన్నా కదలలేరు, మాట్లాడలేరు; కళ్ళు పైకి-కిందికి, రెప్పపాటు మాత్రమే', 'ಪೂರ್ಣ ಎಚ್ಚರವಿದ್ದರೂ ಚಲಿಸಲು, ಮಾತನಾಡಲು ಆಗದು; ಕಣ್ಣು ಮೇಲೆ-ಕೆಳಗೆ, ರೆಪ್ಪೆ ಬಡಿತ ಮಾತ್ರ'],
  ['Basilar stroke is an emergency — call 108; breathing support may be needed', 'బేసిలార్ స్ట్రోక్ అత్యవసరం — 108; శ్వాస సహాయం అవసరం కావచ్చు', 'ಬೇಸಿಲಾರ್ ಸ್ಟ್ರೋಕ್ ತುರ್ತು — 108; ಉಸಿರಾಟ ಬೆಂಬಲ ಬೇಕಾಗಬಹುದು'],
  STROKE_WORK, ['ICU care, eye-blink communication boards, chest and skin care, rehab', 'ICU సంరక్షణ, కంటి రెప్పతో కమ్యూనికేషన్ బోర్డు, ఛాతీ & చర్మ సంరక్షణ, రీహాబ్', 'ICU ಆರೈಕೆ, ರೆಪ್ಪೆ ಸಂವಹನ ಫಲಕ, ಎದೆ ಮತ್ತು ಚರ್ಮ ಆರೈಕೆ, ಪುನರ್ವಸತಿ']);
SY('topbasilar', 'bv', ['Top-of-the-basilar syndrome', 'టాప్-ఆఫ్-ద-బేసిలార్ సిండ్రోమ్', 'ಟಾಪ್-ಆಫ್-ದ-ಬೇಸಿಲಾರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Upper basilar artery: midbrain, thalami, occipital lobes', 'బేసిలార్ పై భాగం: మిడ్‌బ్రెయిన్, థాలమస్, ఆక్సిపిటల్ లోబ్స్', 'ಬೇಸಿಲಾರ್ ಮೇಲ್ಭಾಗ: ಮಿಡ್‌ಬ್ರೈನ್, ಥಾಲಮಸ್, ಆಕ್ಸಿಪಿಟಲ್ ಹಾಲೆ'],
  ['Midbrain eye centres, reticular activating system, visual cortex', 'మిడ్‌బ్రెయిన్ కంటి కేంద్రాలు, మెలకువ వ్యవస్థ, దృష్టి కార్టెక్స్', 'ಮಿಡ್‌ಬ್ರೈನ್ ಕಣ್ಣಿನ ಕೇಂದ್ರ, ಎಚ್ಚರ ವ್ಯವಸ್ಥೆ, ದೃಷ್ಟಿ ಕಾರ್ಟೆಕ್ಸ್'],
  ['Sleepiness or confusion, vertical gaze problems, vision loss, memory trouble — without much weakness', 'మగత/గందరగోళం, పైకి-కిందికి చూపు సమస్య, చూపు కోల్పోవడం, జ్ఞాపకశక్తి సమస్య — ఎక్కువ బలహీనత లేకుండా', 'ಮಂಪರು/ಗೊಂದಲ, ಮೇಲೆ-ಕೆಳಗೆ ನೋಟ ಸಮಸ್ಯೆ, ದೃಷ್ಟಿ ನಷ್ಟ, ನೆನಪಿನ ತೊಂದರೆ — ಹೆಚ್ಚು ದೌರ್ಬಲ್ಯವಿಲ್ಲದೆ'],
  STROKE_RED, STROKE_WORK, STROKE_CARE);
SY('gerstmann', 'bv', ['Gerstmann syndrome', 'గెర్స్ట్‌మన్ సిండ్రోమ్', 'ಗೆರ್ಸ್ಟ್‌ಮನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Dominant (usually left) angular gyrus, parietal lobe', 'ప్రధాన (సాధారణంగా ఎడమ) యాంగ్యులర్ గైరస్, పెరైటల్ లోబ్', 'ಪ್ರಧಾನ (ಸಾಮಾನ್ಯವಾಗಿ ಎಡ) ಆಂಗ್ಯುಲರ್ ಗೈರಸ್, ಪೆರೈಟಲ್ ಹಾಲೆ'],
  ['Parietal association cortex — MCA territory', 'పెరైటల్ అసోసియేషన్ కార్టెక్స్ — MCA ప్రాంతం', 'ಪೆರೈಟಲ್ ಅಸೋಸಿಯೇಷನ್ ಕಾರ್ಟೆಕ್ಸ್ — MCA ಪ್ರದೇಶ'],
  ['Tetrad: cannot write, cannot calculate, finger naming loss, left-right confusion', 'నాలుగు: రాయలేకపోవడం, లెక్కలు చేయలేకపోవడం, వేళ్ళ పేర్లు గుర్తించలేకపోవడం, ఎడమ-కుడి గందరగోళం', 'ನಾಲ್ಕು: ಬರೆಯಲಾಗದು, ಲೆಕ್ಕ ಮಾಡಲಾಗದು, ಬೆರಳು ಗುರುತಿಸಲಾಗದು, ಎಡ-ಬಲ ಗೊಂದಲ'],
  STROKE_RED, ['MRI brain, vascular imaging, cognitive testing', 'MRI బ్రెయిన్, రక్తనాళ ఇమేజింగ్, జ్ఞాన పరీక్షలు', 'MRI ಮೆದುಳು, ರಕ್ತನಾಳ ಚಿತ್ರಣ, ಅರಿವಿನ ಪರೀಕ್ಷೆ'],
  ['Treat the cause, occupational and speech therapy for reading, writing and maths', 'కారణానికి చికిత్స, చదవడం-రాయడం-లెక్కల కోసం ఆక్యుపేషనల్ & స్పీచ్ థెరపీ', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ, ಓದು-ಬರಹ-ಲೆಕ್ಕಕ್ಕೆ ಆಕ್ಯುಪೇಷನಲ್ ಮತ್ತು ಮಾತು ಚಿಕಿತ್ಸೆ']);

/* Spinal cord */
var CORD_WORK = ['Urgent MRI spine, B12, infection and inflammation blood tests', 'అత్యవసర MRI స్పైన్, B12, ఇన్ఫెక్షన్ & వాపు రక్త పరీక్షలు', 'ತುರ್ತು MRI ಬೆನ್ನುಮೂಳೆ, B12, ಸೋಂಕು ಮತ್ತು ಉರಿಯೂತ ರಕ್ತ ಪರೀಕ್ಷೆ'];
var CORD_RED = ['New leg weakness, bladder or bowel problems — same-day emergency', 'కొత్తగా కాళ్ళ బలహీనత, మూత్ర/మల సమస్య — అదే రోజు అత్యవసరం', 'ಹೊಸ ಕಾಲು ದೌರ್ಬಲ್ಯ, ಮೂತ್ರ/ಮಲ ಸಮಸ್ಯೆ — ಅದೇ ದಿನ ತುರ್ತು'];
var CORD_CARE = ['Treat the cause (surgery, steroids or antibiotics as decided), bladder care, pressure-sore prevention, rehab', 'కారణానికి చికిత్స (సర్జరీ/స్టెరాయిడ్స్/యాంటీబయాటిక్స్ డాక్టర్ నిర్ణయం), మూత్రాశయ సంరక్షణ, పుండ్లు రాకుండా జాగ్రత్త, రీహాబ్', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ (ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ/ಸ್ಟೀರಾಯ್ಡ್/ಆ್ಯಂಟಿಬಯೋಟಿಕ್ ವೈದ್ಯರ ನಿರ್ಧಾರ), ಮೂತ್ರಕೋಶ ಆರೈಕೆ, ಹುಣ್ಣು ತಡೆ, ಪುನರ್ವಸತಿ'];
SY('brownsequard', 'sc', ['Brown-Séquard syndrome', 'బ్రౌన్-సెక్వార్డ్ సిండ్రోమ్', 'ಬ್ರೌನ್-ಸೆಕ್ವಾರ್ಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['One half of the spinal cord (hemisection)', 'వెన్నుపాములో సగం భాగం', 'ಬೆನ್ನುಹುರಿಯ ಅರ್ಧ ಭಾಗ'],
  ['Corticospinal tract, dorsal columns, spinothalamic tract', 'కార్టికోస్పైనల్, డోర్సల్ కాలమ్స్, స్పైనోథాలమిక్ మార్గాలు', 'ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್, ಡೋರ್ಸಲ್ ಕಾಲಮ್, ಸ್ಪೈನೋಥಾಲಮಿಕ್ ಮಾರ್ಗ'],
  ['Same-side weakness and vibration/position loss + opposite-side pain and temperature loss', 'అదే వైపు బలహీనత, కంపన/స్థాన స్పర్శ నష్టం + ఎదురు వైపు నొప్పి, వేడి స్పర్శ నష్టం', 'ಅದೇ ಬದಿ ದೌರ್ಬಲ್ಯ, ಕಂಪನ/ಸ್ಥಾನ ನಷ್ಟ + ಎದುರು ಬದಿ ನೋವು, ತಾಪ ಸಂವೇದನೆ ನಷ್ಟ'],
  ['Stab or bullet injury, fast-growing weakness', 'కత్తి/బుల్లెట్ గాయం, వేగంగా పెరిగే బలహీనత', 'ಚಾಕು/ಗುಂಡಿನ ಗಾಯ, ವೇಗವಾಗಿ ಹೆಚ್ಚುವ ದೌರ್ಬಲ್ಯ'], CORD_WORK, CORD_CARE);
SY('asa', 'sc', ['Anterior spinal artery syndrome', 'యాంటీరియర్ స్పైనల్ ఆర్టరీ సిండ్రోమ్', 'ಆಂಟೀರಿಯರ್ ಸ್ಪೈನಲ್ ಆರ್ಟರಿ ಸಿಂಡ್ರೋಮ್'],
  ['Front two-thirds of the cord', 'వెన్నుపాము ముందు మూడింట రెండు భాగాలు', 'ಬೆನ್ನುಹುರಿಯ ಮುಂಭಾಗದ ಮೂರನೇ ಎರಡು'],
  ['Corticospinal and spinothalamic tracts, anterior horns; dorsal columns spared', 'కార్టికోస్పైనల్, స్పైనోథాలమిక్ మార్గాలు, యాంటీరియర్ హార్న్స్; డోర్సల్ కాలమ్స్ సురక్షితం', 'ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್, ಸ್ಪೈನೋಥಾಲಮಿಕ್ ಮಾರ್ಗ, ಆಂಟೀರಿಯರ್ ಹಾರ್ನ್; ಡೋರ್ಸಲ್ ಕಾಲಮ್ ಸುರಕ್ಷಿತ'],
  ['Sudden weakness + pain/temperature loss below the level + bladder trouble; vibration kept', 'అకస్మాత్తు బలహీనత + స్థాయి కింద నొప్పి/వేడి స్పర్శ నష్టం + మూత్ర సమస్య; కంపన స్పర్శ ఉంటుంది', 'ಹಠಾತ್ ದೌರ್ಬಲ್ಯ + ಮಟ್ಟದ ಕೆಳಗೆ ನೋವು/ತಾಪ ನಷ್ಟ + ಮೂತ್ರ ಸಮಸ್ಯೆ; ಕಂಪನ ಉಳಿಯುತ್ತದೆ'],
  ['After aortic surgery or very low blood pressure; sudden back pain', 'అయోర్టా సర్జరీ లేదా చాలా తక్కువ BP తర్వాత; అకస్మాత్తు వెన్నునొప్పి', 'ಅಯೋರ್ಟಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಥವಾ ತುಂಬಾ ಕಡಿಮೆ BP ನಂತರ; ಹಠಾತ್ ಬೆನ್ನುನೋವು'], CORD_WORK, CORD_CARE);
SY('centralcord', 'sc', ['Central cord syndrome', 'సెంట్రల్ కార్డ్ సిండ్రోమ్', 'ಸೆಂಟ್ರಲ್ ಕಾರ್ಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['Centre of the cervical cord', 'మెడ వెన్నుపాము మధ్య భాగం', 'ಕುತ್ತಿಗೆ ಬೆನ್ನುಹುರಿಯ ಮಧ್ಯ'],
  ['Inner (arm) fibres of corticospinal tracts, crossing spinothalamic fibres', 'కార్టికోస్పైనల్ లోపలి (చేతి) ఫైబర్లు, దాటే స్పైనోథాలమిక్ ఫైబర్లు', 'ಕಾರ್ಟಿಕೋಸ್ಪೈನಲ್ ಒಳ (ಕೈ) ನಾರು, ದಾಟುವ ಸ್ಪೈನೋಥಾಲಮಿಕ್ ನಾರು'],
  ['Arms weaker than legs, burning hands, "cape" pain loss over shoulders', 'కాళ్ళ కంటే చేతులు ఎక్కువ బలహీనం, చేతుల్లో మంట, భుజాలపై "కేప్" లాగా స్పర్శ నష్టం', 'ಕಾಲಿಗಿಂತ ಕೈ ಹೆಚ್ಚು ದುರ್ಬಲ, ಕೈ ಉರಿ, ಭುಜದ ಮೇಲೆ "ಕೇಪ್" ಸಂವೇದನೆ ನಷ್ಟ'],
  ['Neck injury in older person with arthritis', 'ఆర్థరైటిస్ ఉన్న పెద్దవారిలో మెడ గాయం', 'ಸಂಧಿವಾತವಿರುವ ಹಿರಿಯರಲ್ಲಿ ಕುತ್ತಿಗೆ ಗಾಯ'], CORD_WORK, CORD_CARE);
SY('posteriorcord', 'sc', ['Posterior cord syndrome', 'పోస్టీరియర్ కార్డ్ సిండ్రోమ్', 'ಪೋಸ್ಟೀರಿಯರ್ ಕಾರ್ಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['Back of the cord (dorsal columns)', 'వెన్నుపాము వెనుక భాగం (డోర్సల్ కాలమ్స్)', 'ಬೆನ್ನುಹುರಿಯ ಹಿಂಭಾಗ (ಡೋರ್ಸಲ್ ಕಾಲಮ್)'],
  ['Gracile and cuneate fasciculi', 'గ్రాసైల్ & క్యూనియేట్ మార్గాలు', 'ಗ್ರಾಸೈಲ್ ಮತ್ತು ಕ್ಯೂನಿಯೇಟ್ ಮಾರ್ಗ'],
  ['Loss of vibration and joint position, unsteady in the dark (Romberg positive); strength kept', 'కంపన, కీళ్ళ స్థాన స్పర్శ నష్టం, చీకట్లో తూలడం (రోంబర్గ్ పాజిటివ్); బలం ఉంటుంది', 'ಕಂಪನ, ಕೀಲು ಸ್ಥಾನ ನಷ್ಟ, ಕತ್ತಲಲ್ಲಿ ತೂರಾಟ (ರೋಂಬರ್ಗ್ ಪಾಸಿಟಿವ್); ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ'],
  ['Low B12 (also from nitrous oxide), copper deficiency, syphilis', 'B12 లోపం (నైట్రస్ ఆక్సైడ్ వల్ల కూడా), కాపర్ లోపం, సిఫిలిస్', 'B12 ಕೊರತೆ (ನೈಟ್ರಸ್ ಆಕ್ಸೈಡ್‌ನಿಂದಲೂ), ತಾಮ್ರ ಕೊರತೆ, ಸಿಫಿಲಿಸ್'], CORD_WORK, ['Correct B12 or copper as prescribed, balance training, fall prevention', 'డాక్టర్ సూచనతో B12/కాపర్ సరిచేయడం, బ్యాలెన్స్ శిక్షణ, పడిపోకుండా జాగ్రత్త', 'ವೈದ್ಯರ ಸೂಚನೆಯಂತೆ B12/ತಾಮ್ರ ಸರಿಪಡಿಸುವುದು, ಸಮತೋಲನ ತರಬೇತಿ, ಬೀಳದಂತೆ ಎಚ್ಚರ']);
SY('caudaequina', 'sc', ['Cauda equina syndrome', 'కౌడా ఈక్వైనా సిండ్రోమ్', 'ಕೌಡಾ ಈಕ್ವೈನಾ ಸಿಂಡ್ರೋಮ್'],
  ['Lumbar and sacral nerve roots below the cord end (below L1–L2)', 'వెన్నుపాము ముగిసిన కింద లంబార్, సాక్రల్ నరాల వేర్లు (L1–L2 కింద)', 'ಬೆನ್ನುಹುರಿ ಕೊನೆಯ ಕೆಳಗಿನ ಲಂಬಾರ್, ಸ್ಯಾಕ್ರಲ್ ನರಬೇರು (L1–L2 ಕೆಳಗೆ)'],
  ['L2–S5 nerve roots (lower motor neuron)', 'L2–S5 నరాల వేర్లు (లోయర్ మోటార్ న్యూరాన్)', 'L2–S5 ನರಬೇರು (ಕೆಳ ಮೋಟಾರ್ ನ್ಯೂರಾನ್)'],
  ['Saddle numbness + bladder/bowel problems + leg pain or weakness, reduced reflexes', 'జీను ప్రాంతం తిమ్మిరి + మూత్ర/మల సమస్య + కాళ్ళ నొప్పి/బలహీనత, తగ్గిన రిఫ్లెక్సులు', 'ಸ್ಯಾಡಲ್ ಜೋಮು + ಮೂತ್ರ/ಮಲ ಸಮಸ್ಯೆ + ಕಾಲು ನೋವು/ದೌರ್ಬಲ್ಯ, ಕಡಿಮೆ ರಿಫ್ಲೆಕ್ಸ್'],
  ['Any bladder change with back pain — emergency MRI the same day', 'వెన్నునొప్పితో ఏ మూత్ర మార్పు ఉన్నా — అదే రోజు అత్యవసర MRI', 'ಬೆನ್ನುನೋವಿನ ಜೊತೆ ಯಾವುದೇ ಮೂತ್ರ ಬದಲಾವಣೆ — ಅದೇ ದಿನ ತುರ್ತು MRI'],
  ['Emergency MRI lumbar spine, bladder scan', 'అత్యవసర MRI లంబార్ స్పైన్, బ్లాడర్ స్కాన్', 'ತುರ್ತು MRI ಲಂಬಾರ್, ಮೂತ್ರಕೋಶ ಸ್ಕ್ಯಾನ್'],
  ['Urgent surgery to relieve pressure when indicated, bladder care, rehab', 'అవసరమైతే ఒత్తిడి తగ్గించే అత్యవసర సర్జరీ, మూత్రాశయ సంరక్షణ, రీహాబ్', 'ಅಗತ್ಯವಿದ್ದರೆ ಒತ್ತಡ ತಗ್ಗಿಸುವ ತುರ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಮೂತ್ರಕೋಶ ಆರೈಕೆ, ಪುನರ್ವಸತಿ']);
SY('conus', 'sc', ['Conus medullaris syndrome', 'కోనస్ మెడుల్లారిస్ సిండ్రోమ్', 'ಕೋನಸ್ ಮೆಡುಲ್ಲಾರಿಸ್ ಸಿಂಡ್ರೋಮ್'],
  ['Cone-shaped end of the cord (around L1)', 'వెన్నుపాము చివరి కోన్ భాగం (L1 దగ్గర)', 'ಬೆನ್ನುಹುರಿಯ ಕೊನೆಯ ಕೋನ್ ಭಾಗ (L1 ಹತ್ತಿರ)'],
  ['Sacral cord segments S3–S5 with nearby roots', 'S3–S5 సాక్రల్ భాగాలు, దగ్గరి వేర్లు', 'S3–S5 ಸ್ಯಾಕ್ರಲ್ ಭಾಗ, ಹತ್ತಿರದ ಬೇರುಗಳು'],
  ['Early bladder/bowel and sexual problems, symmetric saddle numbness, mixed reflex signs', 'ముందుగానే మూత్ర/మల, లైంగిక సమస్యలు, రెండు వైపులా జీను తిమ్మిరి, మిశ్రమ రిఫ్లెక్స్ సంకేతాలు', 'ಬೇಗನೆ ಮೂತ್ರ/ಮಲ, ಲೈಂಗಿಕ ಸಮಸ್ಯೆ, ಎರಡೂ ಬದಿ ಸ್ಯಾಡಲ್ ಜೋಮು, ಮಿಶ್ರ ರಿಫ್ಲೆಕ್ಸ್'],
  CORD_RED, CORD_WORK, CORD_CARE);
SY('syrinx', 'sc', ['Syringomyelia', 'సిరింగోమైలియా', 'ಸಿರಿಂಗೋಮೈಲಿಯಾ'],
  ['Fluid cavity (syrinx) in the centre of the cord, usually cervical', 'వెన్నుపాము మధ్యలో ద్రవ గుహ (సిరింక్స్), సాధారణంగా మెడలో', 'ಬೆನ್ನುಹುರಿಯ ಮಧ್ಯದಲ್ಲಿ ದ್ರವದ ಗುಹೆ (ಸಿರಿಂಕ್ಸ್), ಸಾಮಾನ್ಯವಾಗಿ ಕುತ್ತಿಗೆ'],
  ['Crossing spinothalamic fibres, later anterior horns', 'దాటే స్పైనోథాలమిక్ ఫైబర్లు, తర్వాత యాంటీరియర్ హార్న్స్', 'ದಾಟುವ ಸ್ಪೈನೋಥಾಲಮಿಕ್ ನಾರು, ನಂತರ ಆಂಟೀರಿಯರ್ ಹಾರ್ನ್'],
  ['"Cape" loss of pain/temperature with touch kept, painless burns on hands, hand muscle wasting', 'స్పర్శ ఉన్నా "కేప్" లాగా నొప్పి/వేడి నష్టం, నొప్పి తెలియని చేతి కాలిన గాయాలు, చేతి కండరాలు తగ్గడం', 'ಸ್ಪರ್ಶ ಉಳಿದು "ಕೇಪ್" ನೋವು/ತಾಪ ನಷ್ಟ, ನೋವಿಲ್ಲದ ಕೈ ಸುಟ್ಟ ಗಾಯ, ಕೈ ಸ್ನಾಯು ಕ್ಷೀಣ'],
  ['Fast-worsening weakness, breathing or swallowing change', 'వేగంగా పెరిగే బలహీనత, శ్వాస/మింగడంలో మార్పు', 'ವೇಗವಾಗಿ ಹೆಚ್ಚುವ ದೌರ್ಬಲ್ಯ, ಉಸಿರಾಟ/ನುಂಗುವಿಕೆ ಬದಲಾವಣೆ'],
  ['MRI of brain and whole spine (look for Chiari malformation)', 'MRI బ్రెయిన్ & మొత్తం స్పైన్ (కియారీ మాల్‌ఫార్మేషన్ కోసం)', 'MRI ಮೆದುಳು ಮತ್ತು ಸಂಪೂರ್ಣ ಬೆನ್ನುಮೂಳೆ (ಕಿಯಾರಿ ವಿರೂಪ ನೋಡಲು)'],
  ['Neurosurgical review, protect hands from burns, pain care', 'న్యూరోసర్జన్ సమీక్ష, చేతులను కాలకుండా కాపాడటం, నొప్పి సంరక్షణ', 'ನ್ಯೂರೋಸರ್ಜನ್ ಪರಿಶೀಲನೆ, ಕೈ ಸುಡದಂತೆ ರಕ್ಷಣೆ, ನೋವು ಆರೈಕೆ']);

/* Cranial nerve & eye */
SY('horner', 'cn', ['Horner syndrome', 'హార్నర్ సిండ్రోమ్', 'ಹಾರ್ನರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Anywhere on the 3-neuron sympathetic path: brainstem, cord, lung apex, carotid', '3-న్యూరాన్ సింపథెటిక్ మార్గంలో ఎక్కడైనా: బ్రెయిన్‌స్టెమ్, వెన్నుపాము, ఊపిరితిత్తి పై భాగం, కరోటిడ్', '3-ನ್ಯೂರಾನ್ ಸಿಂಪಥೆಟಿಕ್ ಮಾರ್ಗದಲ್ಲಿ ಎಲ್ಲಾದರೂ: ಬ್ರೈನ್‌ಸ್ಟೆಮ್, ಬೆನ್ನುಹುರಿ, ಶ್ವಾಸಕೋಶದ ತುದಿ, ಕ್ಯಾರೋಟಿಡ್'],
  ['Oculosympathetic pathway', 'కంటి సింపథెటిక్ మార్గం', 'ಕಣ್ಣಿನ ಸಿಂಪಥೆಟಿಕ್ ಮಾರ್ಗ'],
  ['Small pupil (miosis) + mild droopy lid (ptosis) + less sweating on that side', 'చిన్న కనుపాప + కొద్దిగా కనురెప్ప జారడం + ఆ వైపు చెమట తగ్గడం', 'ಸಣ್ಣ ಪಾಪೆ + ಸ್ವಲ್ಪ ರೆಪ್ಪೆ ಜೋತು + ಆ ಬದಿ ಬೆವರು ಕಡಿಮೆ'],
  ['New painful Horner with neck pain — carotid dissection, emergency', 'మెడ నొప్పితో కొత్తగా బాధాకర హార్నర్ — కరోటిడ్ చీలిక, అత్యవసరం', 'ಕುತ್ತಿಗೆ ನೋವಿನೊಂದಿಗೆ ಹೊಸ ನೋವಿನ ಹಾರ್ನರ್ — ಕ್ಯಾರೋಟಿಡ್ ಸೀಳು, ತುರ್ತು'],
  ['Pupil drop tests, MRI/MRA head and neck, chest imaging', 'కనుపాప డ్రాప్ పరీక్షలు, MRI/MRA తల & మెడ, ఛాతీ ఇమేజింగ్', 'ಪಾಪೆ ಡ್ರಾಪ್ ಪರೀಕ್ಷೆ, MRI/MRA ತಲೆ ಮತ್ತು ಕುತ್ತಿಗೆ, ಎದೆ ಚಿತ್ರಣ'],
  ['Treat the underlying cause; the pupil sign itself needs no treatment', 'అసలు కారణానికి చికిత్స; కనుపాప సంకేతానికే చికిత్స అవసరం లేదు', 'ಮೂಲ ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ; ಪಾಪೆ ಚಿಹ್ನೆಗೆ ಪ್ರತ್ಯೇಕ ಚಿಕಿತ್ಸೆ ಬೇಡ']);
SY('ramsayhunt', 'cn', ['Ramsay Hunt syndrome', 'రామ్సే హంట్ సిండ్రోమ్', 'ರಾಮ್ಸೆ ಹಂಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Geniculate ganglion of the facial nerve (shingles virus)', 'ముఖ నరం జెనిక్యులేట్ గ్యాంగ్లియన్ (షింగిల్స్ వైరస్)', 'ಮುಖ ನರದ ಜೆನಿಕ್ಯುಲೇಟ್ ಗ್ಯಾಂಗ್ಲಿಯನ್ (ಶಿಂಗಲ್ಸ್ ವೈರಸ್)'],
  ['CN VII, often CN VIII', 'CN VII, తరచుగా CN VIII', 'CN VII, ಹಲವು ಬಾರಿ CN VIII'],
  ['Face palsy (forehead too) + painful blisters in or around the ear + hearing loss or vertigo', 'ముఖ పక్షవాతం (నుదురు కూడా) + చెవిలో/చుట్టూ నొప్పి బొబ్బలు + వినికిడి తగ్గడం/తల తిరగడం', 'ಮುಖ ಪಾರ್ಶ್ವವಾಯು (ಹಣೆ ಸಹ) + ಕಿವಿಯಲ್ಲಿ/ಸುತ್ತ ನೋವಿನ ಗುಳ್ಳೆ + ಕಿವುಡು/ತಲೆ ತಿರುಗು'],
  ['Eye cannot close — cornea at risk; weak immunity', 'కన్ను మూతపడదు — కార్నియాకు ప్రమాదం; రోగనిరోధక శక్తి తక్కువ', 'ಕಣ್ಣು ಮುಚ್ಚದು — ಕಾರ್ನಿಯಾಗೆ ಅಪಾಯ; ಕಡಿಮೆ ರೋಗನಿರೋಧಕ ಶಕ್ತಿ'],
  ['Clinical diagnosis; hearing test; virus swab if unclear', 'క్లినికల్ నిర్ధారణ; వినికిడి పరీక్ష; అవసరమైతే వైరస్ స్వాబ్', 'ಕ್ಲಿನಿಕಲ್ ನಿರ್ಣಯ; ಶ್ರವಣ ಪರೀಕ್ಷೆ; ಅಗತ್ಯವಿದ್ದರೆ ವೈರಸ್ ಸ್ವಾಬ್'],
  ['Early doctor-prescribed antiviral and steroid, eye protection, pain care', 'త్వరగా డాక్టర్ రాసిన యాంటీవైరల్ & స్టెరాయిడ్, కంటి రక్షణ, నొప్పి సంరక్షణ', 'ಬೇಗ ವೈದ್ಯರು ಬರೆದ ಆ್ಯಂಟಿವೈರಲ್ ಮತ್ತು ಸ್ಟೀರಾಯ್ಡ್, ಕಣ್ಣಿನ ರಕ್ಷಣೆ, ನೋವು ಆರೈಕೆ']);
SY('bell', 'cn', ['Bell palsy', 'బెల్స్ పాల్సీ', 'ಬೆಲ್ಸ್ ಪಾಲ್ಸಿ'],
  ['Facial nerve inside its bony canal', 'ఎముక కాలువలోని ముఖ నరం', 'ಮೂಳೆ ಕಾಲುವೆಯೊಳಗಿನ ಮುಖ ನರ'],
  ['CN VII (lower motor neuron)', 'CN VII (లోయర్ మోటార్ న్యూరాన్)', 'CN VII (ಕೆಳ ಮೋಟಾರ್ ನ್ಯೂರಾನ್)'],
  ['Sudden one-sided face weakness including the forehead, ear ache, taste change, sound sensitivity', 'అకస్మాత్తుగా ఒక వైపు ముఖ బలహీనత (నుదురు సహా), చెవి నొప్పి, రుచి మార్పు, శబ్ద సున్నితత్వం', 'ಹಠಾತ್ ಒಂದು ಬದಿ ಮುಖ ದೌರ್ಬಲ್ಯ (ಹಣೆ ಸಹ), ಕಿವಿ ನೋವು, ರುಚಿ ಬದಲಾವಣೆ, ಶಬ್ದ ಸೂಕ್ಷ್ಮತೆ'],
  ['Forehead spared or arm/leg weak — think stroke, call 108', 'నుదురు సురక్షితం లేదా చేయి/కాలు బలహీనం — స్ట్రోక్ కావచ్చు, 108', 'ಹಣೆ ಸುರಕ್ಷಿತ ಅಥವಾ ಕೈ/ಕಾಲು ದುರ್ಬಲ — ಸ್ಟ್ರೋಕ್ ಆಗಿರಬಹುದು, 108'],
  ['Clinical exam; sugar and BP check; imaging if atypical', 'క్లినికల్ పరీక్ష; షుగర్, BP చెక్; అసాధారణమైతే ఇమేజింగ్', 'ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆ; ಸಕ್ಕರೆ, BP; ಅಸಾಮಾನ್ಯವಾದರೆ ಚಿತ್ರಣ'],
  ['Doctor-prescribed steroid within 72 hours, eye drops and night eye taping, facial exercises', '72 గంటల్లోపు డాక్టర్ రాసిన స్టెరాయిడ్, కంటి చుక్కలు, రాత్రి కంటికి టేప్, ముఖ వ్యాయామాలు', '72 ಗಂಟೆಯೊಳಗೆ ವೈದ್ಯರು ಬರೆದ ಸ್ಟೀರಾಯ್ಡ್, ಕಣ್ಣಿನ ಹನಿ, ರಾತ್ರಿ ಕಣ್ಣಿಗೆ ಟೇಪ್, ಮುಖ ವ್ಯಾಯಾಮ']);
SY('tolosahunt', 'cn', ['Tolosa-Hunt syndrome', 'టొలోసా-హంట్ సిండ్రోమ్', 'ಟೊಲೋಸಾ-ಹಂಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Inflammation in the cavernous sinus / superior orbital fissure', 'కావర్నస్ సైనస్ / సుపీరియర్ ఆర్బిటల్ ఫిషర్‌లో వాపు', 'ಕ್ಯಾವರ್ನಸ್ ಸೈನಸ್ / ಸುಪೀರಿಯರ್ ಆರ್ಬಿಟಲ್ ಫಿಶರ್‌ನಲ್ಲಿ ಉರಿಯೂತ'],
  ['CN III, IV, VI and V1', 'CN III, IV, VI, V1', 'CN III, IV, VI, V1'],
  ['Severe pain behind one eye + double vision from eye-muscle palsies', 'ఒక కంటి వెనుక తీవ్ర నొప్పి + కంటి కండరాల పక్షవాతంతో రెండుగా కనిపించడం', 'ಒಂದು ಕಣ್ಣಿನ ಹಿಂದೆ ತೀವ್ರ ನೋವು + ಕಣ್ಣಿನ ಸ್ನಾಯು ಪಾರ್ಶ್ವವಾಯುವಿನಿಂದ ಎರಡಾಗಿ ಕಾಣುವುದು'],
  ['It is a diagnosis of exclusion — tumour, infection, aneurysm must be ruled out', 'ఇతర కారణాలు తొలగించాకే నిర్ధారణ — ట్యూమర్, ఇన్ఫెక్షన్, అన్యూరిజం లేవని చూడాలి', 'ಇತರ ಕಾರಣ ತಳ್ಳಿದ ನಂತರವೇ ನಿರ್ಣಯ — ಗಡ್ಡೆ, ಸೋಂಕು, ಅನ್ಯೂರಿಸಂ ಇಲ್ಲವೆಂದು ನೋಡಬೇಕು'],
  ['Contrast MRI of orbits and cavernous sinus, blood tests', 'కాంట్రాస్ట్ MRI (కళ్ళ గూళ్ళు, కావర్నస్ సైనస్), రక్త పరీక్షలు', 'ಕಾಂಟ್ರಾಸ್ಟ್ MRI (ಕಣ್ಣಿನ ಗೂಡು, ಕ್ಯಾವರ್ನಸ್ ಸೈನಸ್), ರಕ್ತ ಪರೀಕ್ಷೆ'],
  ['Specialist-guided steroid course, eye patch for double vision', 'స్పెషలిస్ట్ సూచించిన స్టెరాయిడ్ కోర్స్, డబుల్ విజన్‌కు కంటి ప్యాచ్', 'ತಜ್ಞರು ಸೂಚಿಸಿದ ಸ್ಟೀರಾಯ್ಡ್, ಎರಡು ದೃಷ್ಟಿಗೆ ಕಣ್ಣಿನ ಪ್ಯಾಚ್']);
SY('cavernous', 'cn', ['Cavernous sinus syndrome', 'కావర్నస్ సైనస్ సిండ్రోమ్', 'ಕ್ಯಾವರ್ನಸ್ ಸೈನಸ್ ಸಿಂಡ್ರೋಮ್'],
  ['Cavernous sinus beside the pituitary', 'పిట్యూటరీ పక్కన కావర్నస్ సైనస్', 'ಪಿಟ್ಯುಟರಿ ಪಕ್ಕದ ಕ್ಯಾವರ್ನಸ್ ಸೈನಸ್'],
  ['CN III, IV, V1, V2, VI, sympathetic fibres, carotid artery', 'CN III, IV, V1, V2, VI, సింపథెటిక్ ఫైబర్లు, కరోటిడ్', 'CN III, IV, V1, V2, VI, ಸಿಂಪಥೆಟಿಕ್ ನಾರು, ಕ್ಯಾರೋಟಿಡ್'],
  ['Several eye-movement palsies + forehead/cheek numbness ± Horner; bulging red eye if clot or fistula', 'అనేక కంటి కదలిక పక్షవాతాలు + నుదురు/చెంప తిమ్మిరి ± హార్నర్; గడ్డ/ఫిస్టులా అయితే ఎర్రగా ఉబ్బిన కన్ను', 'ಹಲವು ಕಣ್ಣಿನ ಚಲನೆ ಪಾರ್ಶ್ವವಾಯು + ಹಣೆ/ಕೆನ್ನೆ ಜೋಮು ± ಹಾರ್ನರ್; ಹೆಪ್ಪು/ಫಿಸ್ಟುಲಾ ಆದರೆ ಕೆಂಪು ಉಬ್ಬಿದ ಕಣ್ಣು'],
  ['Fever with swollen eye — septic clot, emergency', 'జ్వరంతో ఉబ్బిన కన్ను — సెప్టిక్ గడ్డ, అత్యవసరం', 'ಜ್ವರದೊಂದಿಗೆ ಊದಿದ ಕಣ್ಣು — ಸೆಪ್ಟಿಕ್ ಹೆಪ್ಪು, ತುರ್ತು'],
  ['Contrast MRI/MRV or CT venogram, blood cultures', 'కాంట్రాస్ట్ MRI/MRV లేదా CT వెనోగ్రామ్, బ్లడ్ కల్చర్', 'ಕಾಂಟ್ರಾಸ್ಟ್ MRI/MRV ಅಥವಾ CT ವೆನೋಗ್ರಾಮ್, ಬ್ಲಡ್ ಕಲ್ಚರ್'],
  ['Hospital treatment of the cause (antibiotics, anticoagulation or procedure as decided)', 'కారణానికి ఆసుపత్రి చికిత్స (యాంటీబయాటిక్స్, రక్తం పలుచబరిచేవి లేదా ప్రొసీజర్ — డాక్టర్ నిర్ణయం)', 'ಕಾರಣಕ್ಕೆ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ (ಆ್ಯಂಟಿಬಯೋಟಿಕ್, ರಕ್ತ ತೆಳುಕಾರಕ ಅಥವಾ ಪ್ರಕ್ರಿಯೆ — ವೈದ್ಯರ ನಿರ್ಧಾರ)']);
SY('parinaud', 'cn', ['Parinaud (dorsal midbrain) syndrome', 'పరినాడ్ (డోర్సల్ మిడ్‌బ్రెయిన్) సిండ్రోమ్', 'ಪರಿನಾಡ್ (ಡೋರ್ಸಲ್ ಮಿಡ್‌ಬ್ರೈನ್) ಸಿಂಡ್ರೋಮ್'],
  ['Dorsal midbrain / pineal region', 'మిడ్‌బ్రెయిన్ వెనుక భాగం / పీనియల్ ప్రాంతం', 'ಮಿಡ್‌ಬ್ರೈನ್ ಹಿಂಭಾಗ / ಪೀನಿಯಲ್ ಪ್ರದೇಶ'],
  ['Vertical gaze centre, posterior commissure, pretectal pupil pathway', 'నిలువు చూపు కేంద్రం, పోస్టీరియర్ కమిషర్, కనుపాప మార్గం', 'ಲಂಬ ನೋಟ ಕೇಂದ್ರ, ಪೋಸ್ಟೀರಿಯರ್ ಕಮಿಷರ್, ಪಾಪೆ ಮಾರ್ಗ'],
  ['Cannot look up + convergence-retraction jerks + pupils react to near not light + eyelid retraction', 'పైకి చూడలేరు + కళ్ళు లోపలికి లాగబడే కదలికలు + వెలుతురుకు కాదు దగ్గరకు స్పందించే కనుపాపలు + కనురెప్ప వెనక్కి', 'ಮೇಲೆ ನೋಡಲಾಗದು + ಕಣ್ಣು ಒಳಗೆ ಎಳೆಯುವ ಚಲನೆ + ಬೆಳಕಿಗಲ್ಲ ಹತ್ತಿರಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯಿಸುವ ಪಾಪೆ + ರೆಪ್ಪೆ ಹಿಂದಕ್ಕೆ'],
  ['Headache and vomiting — blocked fluid (hydrocephalus)', 'తలనొప్పి, వాంతులు — ద్రవం అడ్డుపడటం (హైడ్రోసెఫాలస్)', 'ತಲೆನೋವು, ವಾಂತಿ — ದ್ರವ ತಡೆ (ಹೈಡ್ರೋಸೆಫಾಲಸ್)'],
  ['MRI brain with contrast (pineal tumour, stroke, hydrocephalus)', 'కాంట్రాస్ట్ MRI బ్రెయిన్ (పీనియల్ ట్యూమర్, స్ట్రోక్, హైడ్రోసెఫాలస్)', 'ಕಾಂಟ್ರಾಸ್ಟ್ MRI ಮೆದುಳು (ಪೀನಿಯಲ್ ಗಡ್ಡೆ, ಸ್ಟ್ರೋಕ್, ಹೈಡ್ರೋಸೆಫಾಲಸ್)'],
  ['Neurosurgical care of the cause; shunt if hydrocephalus', 'కారణానికి న్యూరోసర్జికల్ చికిత్స; హైడ్రోసెఫాలస్ అయితే షంట్', 'ಕಾರಣಕ್ಕೆ ನ್ಯೂರೋಸರ್ಜಿಕಲ್ ಚಿಕಿತ್ಸೆ; ಹೈಡ್ರೋಸೆಫಾಲಸ್ ಆದರೆ ಶಂಟ್']);
SY('ino', 'cn', ['Internuclear ophthalmoplegia (INO)', 'ఇంటర్‌న్యూక్లియర్ ఆఫ్తాల్మోప్లీజియా (INO)', 'ಇಂಟರ್‌ನ್ಯೂಕ್ಲಿಯರ್ ಆಫ್ತಾಲ್ಮೋಪ್ಲೀಜಿಯಾ (INO)'],
  ['Medial longitudinal fasciculus (MLF) in pons/midbrain', 'పాన్స్/మిడ్‌బ్రెయిన్‌లో MLF', 'ಪಾನ್ಸ್/ಮಿಡ್‌ಬ್ರೈನ್‌ನ MLF'],
  ['MLF linking CN VI nucleus to the opposite CN III nucleus', 'CN VI న్యూక్లియస్‌ను ఎదురు CN III కి కలిపే MLF', 'CN VI ನ್ಯೂಕ್ಲಿಯಸ್‌ನ್ನು ಎದುರು CN IIIಗೆ ಜೋಡಿಸುವ MLF'],
  ['On side gaze one eye fails to turn in + the other eye jerks (nystagmus); convergence kept', 'పక్కకు చూసినప్పుడు ఒక కన్ను లోపలికి తిరగదు + మరో కన్ను కొట్టుకుంటుంది; దగ్గర చూపు సరిగా', 'ಪಕ್ಕಕ್ಕೆ ನೋಡಿದಾಗ ಒಂದು ಕಣ್ಣು ಒಳಗೆ ತಿರುಗದು + ಇನ್ನೊಂದು ಕಣ್ಣು ಜರ್ಕ್; ಹತ್ತಿರ ನೋಟ ಸರಿ'],
  ['Sudden onset in older person — stroke', 'పెద్దవారిలో అకస్మాత్తుగా — స్ట్రోక్', 'ಹಿರಿಯರಲ್ಲಿ ಹಠಾತ್ — ಸ್ಟ್ರೋಕ್'],
  ['MRI brain (MS in young, stroke in older)', 'MRI బ్రెయిన్ (యువతలో MS, పెద్దవారిలో స్ట్రోక్)', 'MRI ಮೆದುಳು (ಯುವಕರಲ್ಲಿ MS, ಹಿರಿಯರಲ್ಲಿ ಸ್ಟ್ರೋಕ್)'],
  ['Treat the cause; prism or patch for double vision', 'కారణానికి చికిత్స; డబుల్ విజన్‌కు ప్రిజం లేదా ప్యాచ్', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ; ಎರಡು ದೃಷ್ಟಿಗೆ ಪ್ರಿಸಂ ಅಥವಾ ಪ್ಯಾಚ್']);
SY('fosterkennedy', 'cn', ['Foster Kennedy syndrome', 'ఫోస్టర్ కెన్నెడీ సిండ్రోమ్', 'ಫೋಸ್ಟರ್ ಕೆನಡಿ ಸಿಂಡ್ರೋಮ್'],
  ['Frontal lobe base mass (e.g. olfactory groove meningioma)', 'ఫ్రంటల్ లోబ్ కింది గడ్డ (ఉదా. ఆల్ఫ్యాక్టరీ గ్రూవ్ మెనింజియోమా)', 'ಫ್ರಂಟಲ್ ಹಾಲೆಯ ತಳದ ಗಡ್ಡೆ (ಉದಾ. ಓಲ್ಫ್ಯಾಕ್ಟರಿ ಗ್ರೂವ್ ಮೆನಿಂಜಿಯೋಮಾ)'],
  ['Same-side optic nerve (compressed), raised brain pressure, CN I', 'అదే వైపు ఆప్టిక్ నరం (నొక్కబడి), పెరిగిన మెదడు ఒత్తిడి, CN I', 'ಅದೇ ಬದಿ ಆಪ್ಟಿಕ್ ನರ (ಒತ್ತಲ್ಪಟ್ಟು), ಹೆಚ್ಚಿದ ಮೆದುಳಿನ ಒತ್ತಡ, CN I'],
  ['Same-side optic atrophy + opposite-side papilloedema + loss of smell', 'అదే వైపు ఆప్టిక్ అట్రోఫీ + ఎదురు వైపు పాపిల్లోడీమా + వాసన కోల్పోవడం', 'ಅದೇ ಬದಿ ಆಪ್ಟಿಕ್ ಅಟ್ರೋಫಿ + ಎದುರು ಪ್ಯಾಪಿಲ್ಲೋಡೀಮಾ + ವಾಸನೆ ನಷ್ಟ'],
  ['Progressive vision loss, personality change, morning headaches', 'క్రమంగా చూపు తగ్గడం, వ్యక్తిత్వ మార్పు, ఉదయం తలనొప్పులు', 'ಕ್ರಮೇಣ ದೃಷ್ಟಿ ನಷ್ಟ, ವ್ಯಕ್ತಿತ್ವ ಬದಲಾವಣೆ, ಬೆಳಿಗ್ಗೆ ತಲೆನೋವು'],
  ['Contrast MRI brain, formal visual fields', 'కాంట్రాస్ట్ MRI బ్రెయిన్, దృష్టి క్షేత్ర పరీక్ష', 'ಕಾಂಟ್ರಾಸ್ಟ್ MRI ಮೆದುಳು, ದೃಷ್ಟಿ ಕ್ಷೇತ್ರ ಪರೀಕ್ಷೆ'],
  ['Neurosurgical management of the mass, low-vision support', 'గడ్డకు న్యూరోసర్జికల్ చికిత్స, తక్కువ చూపు సహాయం', 'ಗಡ್ಡೆಗೆ ನ್ಯೂರೋಸರ್ಜಿಕಲ್ ಚಿಕಿತ್ಸೆ, ಕಡಿಮೆ ದೃಷ್ಟಿ ಬೆಂಬಲ']);

/* Peripheral nerve & neuromuscular */
SY('gbs', 'pn', ['Guillain-Barré syndrome (GBS)', 'గిలాన్-బారే సిండ్రోమ్ (GBS)', 'ಗಿಲಾನ್-ಬಾರೆ ಸಿಂಡ್ರೋಮ್ (GBS)'],
  ['Peripheral nerves and roots (immune attack)', 'పరిధీయ నరాలు, వేర్లు (రోగనిరోధక దాడి)', 'ಬಾಹ್ಯ ನರ ಮತ್ತು ಬೇರು (ರೋಗನಿರೋಧಕ ದಾಳಿ)'],
  ['Myelin or axons of motor, sensory and autonomic nerves', 'మోటార్, సెన్సరీ, స్వయంచాలిత నరాల మైలిన్ లేదా ఆక్సాన్లు', 'ಮೋಟಾರ್, ಸಂವೇದಿ, ಸ್ವಯಂಚಾಲಿತ ನರಗಳ ಮೈಲಿನ್ ಅಥವಾ ಆಕ್ಸಾನ್'],
  ['Ascending weakness from the legs + lost reflexes + tingling, often after diarrhoea or a viral illness', 'కాళ్ళ నుండి పైకి పెరిగే బలహీనత + రిఫ్లెక్సులు పోవడం + జలదరింపు, తరచు విరేచనాలు/వైరల్ జ్వరం తర్వాత', 'ಕಾಲಿನಿಂದ ಮೇಲೇರುವ ದೌರ್ಬಲ್ಯ + ರಿಫ್ಲೆಕ್ಸ್ ನಷ್ಟ + ಜುಮ್ಮೆನಿಸುವಿಕೆ, ಹಲವು ಬಾರಿ ಅತಿಸಾರ/ವೈರಲ್ ನಂತರ'],
  ['Breathlessness, weak cough, trouble swallowing, BP or heart-rate swings — ICU', 'ఊపిరి ఆడకపోవడం, బలహీన దగ్గు, మింగడం కష్టం, BP/గుండె వేగం మార్పులు — ICU', 'ಉಸಿರು ಕಟ್ಟುವಿಕೆ, ದುರ್ಬಲ ಕೆಮ್ಮು, ನುಂಗಲು ಕಷ್ಟ, BP/ಹೃದಯ ಬಡಿತ ಏರಿಳಿತ — ICU'],
  ['Nerve conduction study, lumbar puncture (high protein, normal cells), breathing capacity checks', 'నరాల కండక్షన్ పరీక్ష, లంబార్ పంక్చర్ (ఎక్కువ ప్రోటీన్, సాధారణ కణాలు), శ్వాస సామర్థ్య చెక్', 'ನರ ವಾಹಕ ಪರೀಕ್ಷೆ, ಲಂಬಾರ್ ಪಂಕ್ಚರ್ (ಹೆಚ್ಚು ಪ್ರೋಟೀನ್, ಸಾಮಾನ್ಯ ಕೋಶ), ಉಸಿರಾಟ ಸಾಮರ್ಥ್ಯ'],
  ['Hospital IVIG or plasma exchange, breathing monitoring, clot and pressure-sore prevention, rehab', 'ఆసుపత్రిలో IVIG లేదా ప్లాస్మా మార్పిడి, శ్వాస పర్యవేక్షణ, గడ్డలు/పుండ్లు రాకుండా, రీహాబ్', 'ಆಸ್ಪತ್ರೆಯಲ್ಲಿ IVIG ಅಥವಾ ಪ್ಲಾಸ್ಮಾ ವಿನಿಮಯ, ಉಸಿರಾಟ ನಿಗಾ, ಹೆಪ್ಪು/ಹುಣ್ಣು ತಡೆ, ಪುನರ್ವಸತಿ']);
SY('millerfisher', 'pn', ['Miller Fisher syndrome', 'మిల్లర్ ఫిషర్ సిండ్రోమ్', 'ಮಿಲ್ಲರ್ ಫಿಶರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Cranial and peripheral nerves (GBS variant)', 'కపాల & పరిధీయ నరాలు (GBS రకం)', 'ಕಪಾಲ ಮತ್ತು ಬಾಹ್ಯ ನರ (GBS ರೂಪ)'],
  ['Eye-movement nerves, sensory nerves (anti-GQ1b antibody)', 'కంటి కదలిక నరాలు, సెన్సరీ నరాలు (యాంటీ-GQ1b యాంటీబాడీ)', 'ಕಣ್ಣಿನ ಚಲನೆ ನರ, ಸಂವೇದಿ ನರ (ಆ್ಯಂಟಿ-GQ1b)'],
  ['Triad: eye-movement paralysis (double vision) + ataxia + lost reflexes', 'త్రయం: కంటి కదలిక పక్షవాతం (డబుల్ విజన్) + అటాక్సియా + రిఫ్లెక్సులు పోవడం', 'ತ್ರಯ: ಕಣ್ಣಿನ ಚಲನೆ ಪಾರ್ಶ್ವವಾಯು (ಎರಡು ದೃಷ್ಟಿ) + ಅಟಾಕ್ಸಿಯಾ + ರಿಫ್ಲೆಕ್ಸ್ ನಷ್ಟ'],
  ['Spreading weakness or swallowing/breathing trouble', 'వ్యాపించే బలహీనత, మింగడం/శ్వాస కష్టం', 'ಹರಡುವ ದೌರ್ಬಲ್ಯ, ನುಂಗುವ/ಉಸಿರಾಟದ ತೊಂದರೆ'],
  ['Anti-GQ1b antibody, nerve conduction, lumbar puncture, MRI to exclude brainstem stroke', 'యాంటీ-GQ1b, నరాల కండక్షన్, లంబార్ పంక్చర్, బ్రెయిన్‌స్టెమ్ స్ట్రోక్ కాదని MRI', 'ಆ್ಯಂಟಿ-GQ1b, ನರ ವಾಹಕ, ಲಂಬಾರ್ ಪಂಕ್ಚರ್, ಬ್ರೈನ್‌ಸ್ಟೆಮ್ ಸ್ಟ್ರೋಕ್ ಅಲ್ಲವೆಂದು MRI'],
  ['Hospital monitoring; usually recovers over weeks to months; IVIG in some', 'ఆసుపత్రి పర్యవేక్షణ; సాధారణంగా వారాలు-నెలల్లో కోలుకుంటారు; కొందరికి IVIG', 'ಆಸ್ಪತ್ರೆ ನಿಗಾ; ಸಾಮಾನ್ಯವಾಗಿ ವಾರ-ತಿಂಗಳಲ್ಲಿ ಚೇತರಿಕೆ; ಕೆಲವರಿಗೆ IVIG']);
SY('lems', 'pn', ['Lambert-Eaton myasthenic syndrome (LEMS)', 'లాంబర్ట్-ఈటన్ మయస్తెనిక్ సిండ్రోమ్ (LEMS)', 'ಲ್ಯಾಂಬರ್ಟ್-ಈಟನ್ ಮಯಸ್ತೆನಿಕ್ ಸಿಂಡ್ರೋಮ್ (LEMS)'],
  ['Presynaptic neuromuscular junction', 'ప్రీసినాప్టిక్ న్యూరోమస్క్యులర్ జంక్షన్', 'ಪ್ರೀಸಿನಾಪ್ಟಿಕ್ ನ್ಯೂರೋಮಸ್ಕ್ಯುಲರ್ ಜಂಕ್ಷನ್'],
  ['Voltage-gated calcium channels (antibodies)', 'వోల్టేజ్-గేటెడ్ కాల్షియం చానెల్స్ (యాంటీబాడీలు)', 'ವೋಲ್ಟೇಜ್-ಗೇಟೆಡ್ ಕ್ಯಾಲ್ಸಿಯಂ ಚಾನೆಲ್ (ಪ್ರತಿಕಾಯ)'],
  ['Hip/shoulder weakness that briefly improves with effort + low reflexes + dry mouth', 'ప్రయత్నంతో కొద్దిసేపు మెరుగయ్యే తుంటి/భుజ బలహీనత + తక్కువ రిఫ్లెక్సులు + నోరు ఎండిపోవడం', 'ಪ್ರಯತ್ನದಿಂದ ಸ್ವಲ್ಪ ಸುಧಾರಿಸುವ ಸೊಂಟ/ಭುಜ ದೌರ್ಬಲ್ಯ + ಕಡಿಮೆ ರಿಫ್ಲೆಕ್ಸ್ + ಬಾಯಿ ಒಣಗುವಿಕೆ'],
  ['Smoker with weight loss — screen for small cell lung cancer', 'బరువు తగ్గుతున్న పొగతాగేవారు — స్మాల్ సెల్ లంగ్ క్యాన్సర్ స్క్రీనింగ్', 'ತೂಕ ಇಳಿಯುತ್ತಿರುವ ಧೂಮಪಾನಿ — ಸ್ಮಾಲ್ ಸೆಲ್ ಶ್ವಾಸಕೋಶ ಕ್ಯಾನ್ಸರ್ ಪರೀಕ್ಷೆ'],
  ['VGCC antibodies, repetitive nerve stimulation (increment), CT/PET chest', 'VGCC యాంటీబాడీలు, రిపీటిటివ్ నర్వ్ స్టిమ్యులేషన్, CT/PET ఛాతీ', 'VGCC ಪ್ರತಿಕಾಯ, ಪುನರಾವರ್ತಿತ ನರ ಉತ್ತೇಜನ, CT/PET ಎದೆ'],
  ['Treat any tumour; specialist-led symptomatic and immune treatment', 'ఏదైనా ట్యూమర్‌కు చికిత్స; స్పెషలిస్ట్ నేతృత్వంలో లక్షణ & రోగనిరోధక చికిత్స', 'ಯಾವುದೇ ಗಡ್ಡೆಗೆ ಚಿಕಿತ್ಸೆ; ತಜ್ಞರ ನೇತೃತ್ವದ ಲಕ್ಷಣ ಮತ್ತು ರೋಗನಿರೋಧಕ ಚಿಕಿತ್ಸೆ']);
SY('carpal', 'pn', ['Carpal tunnel syndrome', 'కార్పల్ టన్నెల్ సిండ్రోమ్', 'ಕಾರ್ಪಲ್ ಟನಲ್ ಸಿಂಡ್ರೋಮ್'],
  ['Median nerve at the wrist', 'మణికట్టు వద్ద మీడియన్ నరం', 'ಮಣಿಕಟ್ಟಿನಲ್ಲಿ ಮೀಡಿಯನ್ ನರ'],
  ['Median nerve (C6–T1 fibres)', 'మీడియన్ నరం (C6–T1)', 'ಮೀಡಿಯನ್ ನರ (C6–T1)'],
  ['Night tingling in thumb, index and middle fingers + shaking hand helps + weak thumb grip', 'బొటనవేలు, చూపుడు, మధ్యవేలిలో రాత్రి జలదరింపు + చేయి విదిలిస్తే తగ్గడం + బొటనవేలి పట్టు బలహీనం', 'ಹೆಬ್ಬೆರಳು, ತೋರು, ಮಧ್ಯ ಬೆರಳಿನಲ್ಲಿ ರಾತ್ರಿ ಜುಮ್ಮೆನಿಸುವಿಕೆ + ಕೈ ಕೊಡವಿದರೆ ಕಡಿಮೆ + ಹೆಬ್ಬೆರಳು ಹಿಡಿತ ದುರ್ಬಲ'],
  ['Thumb-muscle wasting or constant numbness — needs prompt review', 'బొటనవేలి కండరం తగ్గడం లేదా ఎప్పుడూ తిమ్మిరి — త్వరగా చూపించాలి', 'ಹೆಬ್ಬೆರಳು ಸ್ನಾಯು ಕ್ಷೀಣ ಅಥವಾ ನಿರಂತರ ಜೋಮು — ಬೇಗ ಪರೀಕ್ಷೆ'],
  ['Nerve conduction study; thyroid and sugar check', 'నరాల కండక్షన్ పరీక్ష; థైరాయిడ్, షుగర్ చెక్', 'ನರ ವಾಹಕ ಪರೀಕ್ಷೆ; ಥೈರಾಯ್ಡ್, ಸಕ್ಕರೆ'],
  ['Night wrist splint, activity changes, steroid injection or release surgery when advised', 'రాత్రి మణికట్టు స్ప్లింట్, పని మార్పులు, సూచిస్తే ఇంజెక్షన్ లేదా సర్జరీ', 'ರಾತ್ರಿ ಮಣಿಕಟ್ಟು ಸ್ಪ್ಲಿಂಟ್, ಕೆಲಸ ಬದಲಾವಣೆ, ಸೂಚಿಸಿದರೆ ಇಂಜೆಕ್ಷನ್ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ']);
SY('cubital', 'pn', ['Cubital tunnel syndrome', 'క్యూబిటల్ టన్నెల్ సిండ్రోమ్', 'ಕ್ಯೂಬಿಟಲ್ ಟನಲ್ ಸಿಂಡ್ರೋಮ್'],
  ['Ulnar nerve at the elbow', 'మోచేతి వద్ద అల్నార్ నరం', 'ಮೊಣಕೈಯಲ್ಲಿ ಅಲ್ನಾರ್ ನರ'],
  ['Ulnar nerve (C8–T1)', 'అల్నార్ నరం (C8–T1)', 'ಅಲ್ನಾರ್ ನರ (C8–T1)'],
  ['Numb ring and little finger + weak grip and finger spreading + worse with elbow bent', 'ఉంగరం, చిటికెన వేలు తిమ్మిరి + పట్టు బలహీనం + మోచేయి వంచితే ఎక్కువ', 'ಉಂಗುರ, ಕಿರುಬೆರಳು ಜೋಮು + ಹಿಡಿತ ದುರ್ಬಲ + ಮೊಣಕೈ ಮಡಚಿದರೆ ಹೆಚ್ಚು'],
  ['Hand muscle wasting or claw hand', 'చేతి కండరాలు తగ్గడం లేదా క్లా హ్యాండ్', 'ಕೈ ಸ್ನಾಯು ಕ್ಷೀಣ ಅಥವಾ ಕ್ಲಾ ಹ್ಯಾಂಡ್'],
  ['Nerve conduction study, elbow imaging if needed', 'నరాల కండక్షన్ పరీక్ష, అవసరమైతే మోచేతి ఇమేజింగ్', 'ನರ ವಾಹಕ ಪರೀಕ್ಷೆ, ಅಗತ್ಯವಿದ್ದರೆ ಮೊಣಕೈ ಚಿತ್ರಣ'],
  ['Avoid leaning on elbows, night elbow pad/splint, surgery if worsening', 'మోచేతులపై ఆనకుండా, రాత్రి మోచేతి ప్యాడ్/స్ప్లింట్, పెరిగితే సర్జరీ', 'ಮೊಣಕೈ ಮೇಲೆ ಒರಗದಿರಿ, ರಾತ್ರಿ ಪ್ಯಾಡ್/ಸ್ಪ್ಲಿಂಟ್, ಹೆಚ್ಚಾದರೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ']);
SY('tarsal', 'pn', ['Tarsal tunnel syndrome', 'టార్సల్ టన్నెల్ సిండ్రోమ్', 'ಟಾರ್ಸಲ್ ಟನಲ್ ಸಿಂಡ್ರೋಮ್'],
  ['Tibial nerve behind the inner ankle', 'లోపలి చీలమండ వెనుక టిబియల్ నరం', 'ಒಳ ಪಾದದ ಗಂಟಿನ ಹಿಂದೆ ಟಿಬಿಯಲ್ ನರ'],
  ['Posterior tibial nerve and plantar branches', 'పోస్టీరియర్ టిబియల్ నరం, అరికాలి శాఖలు', 'ಪೋಸ್ಟೀರಿಯರ್ ಟಿಬಿಯಲ್ ನರ, ಅಂಗಾಲಿನ ಶಾಖೆ'],
  ['Burning or tingling in the sole, worse standing/walking, tender inner ankle', 'అరికాలిలో మంట/జలదరింపు, నిలబడితే/నడిస్తే ఎక్కువ, లోపలి చీలమండ నొప్పి', 'ಅಂಗಾಲಿನಲ್ಲಿ ಉರಿ/ಜುಮ್ಮೆನಿಸುವಿಕೆ, ನಿಂತಾಗ/ನಡೆದಾಗ ಹೆಚ್ಚು, ಒಳ ಗಂಟು ನೋವು'],
  ['Foot sores in diabetes, spreading numbness in both feet (neuropathy instead)', 'షుగర్‌లో పాదాల పుండ్లు, రెండు పాదాల్లో వ్యాపించే తిమ్మిరి (న్యూరోపతి కావచ్చు)', 'ಸಕ್ಕರೆ ಕಾಯಿಲೆಯಲ್ಲಿ ಪಾದ ಹುಣ್ಣು, ಎರಡೂ ಪಾದಗಳಲ್ಲಿ ಹರಡುವ ಜೋಮು (ನ್ಯೂರೋಪತಿ ಆಗಿರಬಹುದು)'],
  ['Nerve conduction, ankle ultrasound/MRI', 'నరాల కండక్షన్, చీలమండ అల్ట్రాసౌండ్/MRI', 'ನರ ವಾಹಕ, ಗಂಟು ಅಲ್ಟ್ರಾಸೌಂಡ್/MRI'],
  ['Supportive footwear/insoles, rest, physio; surgery for persistent cases', 'సపోర్ట్ చెప్పులు/ఇన్‌సోల్స్, విశ్రాంతి, ఫిజియో; తగ్గకపోతే సర్జరీ', 'ಬೆಂಬಲ ಪಾದರಕ್ಷೆ/ಇನ್‌ಸೋಲ್, ವಿಶ್ರಾಂತಿ, ಫಿಸಿಯೋ; ಕಡಿಮೆಯಾಗದಿದ್ದರೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ']);
SY('tos', 'pn', ['Thoracic outlet syndrome', 'థొరాసిక్ ఔట్‌లెట్ సిండ్రోమ్', 'ಥೊರಾಸಿಕ್ ಔಟ್‌ಲೆಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Space between collarbone and first rib (sometimes a cervical rib)', 'కాలర్‌బోన్, మొదటి పక్కటెముక మధ్య (కొన్నిసార్లు సర్వైకల్ రిబ్)', 'ಕಾಲರ್‌ಬೋನ್ ಮತ್ತು ಮೊದಲ ಪಕ್ಕೆಲುಬಿನ ನಡುವೆ (ಕೆಲವೊಮ್ಮೆ ಸರ್ವೈಕಲ್ ರಿಬ್)'],
  ['Lower brachial plexus (C8–T1), subclavian vessels', 'కింది బ్రేకియల్ ప్లెక్సస్ (C8–T1), సబ్‌క్లేవియన్ రక్తనాళాలు', 'ಕೆಳ ಬ್ರೇಕಿಯಲ್ ಪ್ಲೆಕ್ಸಸ್ (C8–T1), ಸಬ್‌ಕ್ಲೇವಿಯನ್ ರಕ್ತನಾಳ'],
  ['Arm tingling on the little-finger side, worse with arms raised, hand weakness; swelling or colour change if vessels involved', 'చేతులు ఎత్తితే చిటికెన వేలి వైపు జలదరింపు, చేతి బలహీనత; రక్తనాళం అయితే వాపు/రంగు మార్పు', 'ಕೈ ಎತ್ತಿದಾಗ ಕಿರುಬೆರಳಿನ ಬದಿ ಜುಮ್ಮೆನಿಸುವಿಕೆ, ಕೈ ದೌರ್ಬಲ್ಯ; ರಕ್ತನಾಳವಾದರೆ ಊತ/ಬಣ್ಣ ಬದಲಾವಣೆ'],
  ['Cold, pale or swollen arm — vascular emergency', 'చల్లని, పాలిపోయిన లేదా ఉబ్బిన చేయి — రక్తనాళ అత్యవసరం', 'ತಣ್ಣಗಾದ, ಬಿಳಿಚಿದ ಅಥವಾ ಊದಿದ ಕೈ — ರಕ್ತನಾಳ ತುರ್ತು'],
  ['Neck X-ray (cervical rib), nerve studies, vascular ultrasound', 'మెడ ఎక్స్‌రే (సర్వైకల్ రిబ్), నరాల పరీక్షలు, రక్తనాళ అల్ట్రాసౌండ్', 'ಕುತ್ತಿಗೆ ಎಕ್ಸ್‌ರೇ (ಸರ್ವೈಕಲ್ ರಿಬ್), ನರ ಪರೀಕ್ಷೆ, ರಕ್ತನಾಳ ಅಲ್ಟ್ರಾಸೌಂಡ್'],
  ['Posture and shoulder-girdle physiotherapy; surgery for proven compression', 'భంగిమ, భుజ ఫిజియోథెరపీ; నిర్ధారిత ఒత్తిడికి సర్జరీ', 'ಭಂಗಿ ಮತ್ತು ಭುಜ ಫಿಸಿಯೋಥೆರಪಿ; ದೃಢಪಟ್ಟ ಒತ್ತಡಕ್ಕೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ']);
SY('piriformis', 'pn', ['Piriformis syndrome', 'పిరిఫార్మిస్ సిండ్రోమ్', 'ಪಿರಿಫಾರ್ಮಿಸ್ ಸಿಂಡ್ರೋಮ್'],
  ['Sciatic nerve under the piriformis muscle in the buttock', 'పిరుదులో పిరిఫార్మిస్ కండరం కింద సయాటిక్ నరం', 'ಪೃಷ್ಠದ ಪಿರಿಫಾರ್ಮಿಸ್ ಸ್ನಾಯುವಿನ ಕೆಳಗೆ ಸಯಾಟಿಕ್ ನರ'],
  ['Sciatic nerve', 'సయాటిక్ నరం', 'ಸಯಾಟಿಕ್ ನರ'],
  ['Deep buttock pain + pain down the back of the leg, worse sitting; back exam normal', 'పిరుదు లోతులో నొప్పి + కాలు వెనుక నొప్పి, కూర్చుంటే ఎక్కువ; వెన్ను పరీక్ష సాధారణం', 'ಪೃಷ್ಠದ ಆಳದ ನೋವು + ಕಾಲಿನ ಹಿಂಭಾಗ ನೋವು, ಕುಳಿತರೆ ಹೆಚ್ಚು; ಬೆನ್ನು ಪರೀಕ್ಷೆ ಸಾಮಾನ್ಯ'],
  ['Leg weakness, bladder change or saddle numbness — not piriformis, urgent review', 'కాలు బలహీనత, మూత్ర మార్పు, జీను తిమ్మిరి — ఇది పిరిఫార్మిస్ కాదు, త్వరగా చూపించాలి', 'ಕಾಲು ದೌರ್ಬಲ್ಯ, ಮೂತ್ರ ಬದಲಾವಣೆ, ಸ್ಯಾಡಲ್ ಜೋಮು — ಇದು ಪಿರಿಫಾರ್ಮಿಸ್ ಅಲ್ಲ, ಬೇಗ ಪರೀಕ್ಷೆ'],
  ['Clinical tests; MRI spine to exclude a disc', 'క్లినికల్ పరీక్షలు; డిస్క్ కాదని MRI స్పైన్', 'ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆ; ಡಿಸ್ಕ್ ಅಲ್ಲವೆಂದು MRI'],
  ['Stretching, physiotherapy, sitting breaks; injection if advised', 'స్ట్రెచింగ్, ఫిజియో, కూర్చోవడంలో విరామాలు; సూచిస్తే ఇంజెక్షన్', 'ಸ್ಟ್ರೆಚಿಂಗ್, ಫಿಸಿಯೋ, ಕುಳಿತುಕೊಳ್ಳುವಲ್ಲಿ ವಿರಾಮ; ಸೂಚಿಸಿದರೆ ಇಂಜೆಕ್ಷನ್']);

/* Epilepsy & pediatric */
var EP_RED = ['Seizure over 5 minutes, breathing trouble, not waking — call 108', '5 నిమిషాలకు మించిన మూర్ఛ, శ్వాస కష్టం, మెలకువ రాకపోవడం — 108', '5 ನಿಮಿಷ ಮೀರಿದ ಸೆಳೆತ, ಉಸಿರಾಟದ ತೊಂದರೆ, ಎಚ್ಚರವಾಗದಿರುವುದು — 108'];
var EP_CARE = ['Specialist anti-seizure plan, rescue-medicine plan, therapies for development, family support', 'స్పెషలిస్ట్ మూర్ఛ చికిత్స ప్లాన్, రెస్క్యూ మందు ప్లాన్, అభివృద్ధి థెరపీలు, కుటుంబ సహాయం', 'ತಜ್ಞರ ಸೆಳೆತ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ, ರೆಸ್ಕ್ಯೂ ಔಷಧಿ ಯೋಜನೆ, ಬೆಳವಣಿಗೆ ಚಿಕಿತ್ಸೆ, ಕುಟುಂಬ ಬೆಂಬಲ'];
SY('west', 'ep', ['West syndrome (infantile spasms)', 'వెస్ట్ సిండ్రోమ్ (శిశు స్పాజమ్స్)', 'ವೆಸ್ಟ್ ಸಿಂಡ್ರೋಮ್ (ಶಿಶು ಸ್ಪಾಸಮ್)'],
  ['Whole developing brain; many causes (brain injury, genetic, tuberous sclerosis)', 'అభివృద్ధి చెందుతున్న మొత్తం మెదడు; అనేక కారణాలు (మెదడు గాయం, జన్యు, ట్యూబరస్ స్క్లెరోసిస్)', 'ಬೆಳೆಯುತ್ತಿರುವ ಸಂಪೂರ್ಣ ಮೆದುಳು; ಹಲವು ಕಾರಣ (ಮೆದುಳು ಗಾಯ, ಆನುವಂಶಿಕ, ಟ್ಯೂಬರಸ್ ಸ್ಕ್ಲೆರೋಸಿಸ್)'],
  ['Diffuse cortical networks', 'విస్తృత కార్టికల్ నెట్‌వర్క్‌లు', 'ವ್ಯಾಪಕ ಕಾರ್ಟಿಕಲ್ ಜಾಲ'],
  ['Triad: clusters of jack-knife spasms in infants + hypsarrhythmia on EEG + developmental slowing', 'త్రయం: శిశువుల్లో వరుస ముందుకు వంగే స్పాజమ్స్ + EEGలో హిప్సారిత్మియా + అభివృద్ధి మందగించడం', 'ತ್ರಯ: ಶಿಶುಗಳಲ್ಲಿ ಸರಣಿ ಮುಂದೆ ಬಾಗುವ ಸ್ಪಾಸಮ್ + EEGಯಲ್ಲಿ ಹಿಪ್ಸಾರಿತ್ಮಿಯಾ + ಬೆಳವಣಿಗೆ ಹಿಂದುಳಿತ'],
  ['Any clusters of spasms in a baby — see a doctor the same week; early treatment matters', 'శిశువుకు వరుస స్పాజమ్స్ — అదే వారం డాక్టర్‌ను కలవండి; త్వరగా చికిత్స ముఖ్యం', 'ಮಗುವಿಗೆ ಸರಣಿ ಸ್ಪಾಸಮ್ — ಅದೇ ವಾರ ವೈದ್ಯರನ್ನು ಕಾಣಿ; ಬೇಗ ಚಿಕಿತ್ಸೆ ಮುಖ್ಯ'],
  ['Sleep EEG, MRI brain, metabolic and genetic tests', 'స్లీప్ EEG, MRI బ్రెయిన్, మెటబాలిక్ & జన్యు పరీక్షలు', 'ನಿದ್ರೆ EEG, MRI ಮೆದುಳು, ಚಯಾಪಚಯ ಮತ್ತು ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ'],
  ['Urgent specialist treatment (hormonal therapy or vigabatrin as decided), development therapy', 'అత్యవసర స్పెషలిస్ట్ చికిత్స (హార్మోన్ థెరపీ లేదా విగాబాట్రిన్ — డాక్టర్ నిర్ణయం), అభివృద్ధి థెరపీ', 'ತುರ್ತು ತಜ್ಞ ಚಿಕಿತ್ಸೆ (ಹಾರ್ಮೋನ್ ಚಿಕಿತ್ಸೆ ಅಥವಾ ವಿಗಾಬಾಟ್ರಿನ್ — ವೈದ್ಯರ ನಿರ್ಧಾರ), ಬೆಳವಣಿಗೆ ಚಿಕಿತ್ಸೆ']);
SY('lgs', 'ep', ['Lennox-Gastaut syndrome', 'లెనాక్స్-గాస్టాట్ సిండ్రోమ్', 'ಲೆನಾಕ್ಸ್-ಗ್ಯಾಸ್ಟಾಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Widespread cortical-thalamic networks', 'విస్తృత కార్టెక్స్-థాలమస్ నెట్‌వర్క్‌లు', 'ವ್ಯಾಪಕ ಕಾರ್ಟೆಕ್ಸ್-ಥಾಲಮಸ್ ಜಾಲ'],
  ['Diffuse networks', 'విస్తృత నెట్‌వర్క్‌లు', 'ವ್ಯಾಪಕ ಜಾಲ'],
  ['Triad: many seizure types incl. drop attacks + slow spike-wave on EEG + learning disability', 'త్రయం: అనేక మూర్ఛ రకాలు (కిందపడే అటాక్స్ సహా) + EEGలో నెమ్మది స్పైక్-వేవ్ + నేర్చుకునే ఇబ్బంది', 'ತ್ರಯ: ಹಲವು ಸೆಳೆತ ಪ್ರಕಾರ (ಬೀಳುವ ದಾಳಿ ಸಹ) + EEGಯಲ್ಲಿ ನಿಧಾನ ಸ್ಪೈಕ್-ವೇವ್ + ಕಲಿಕೆ ತೊಂದರೆ'],
  ['Head injuries from drop attacks; prolonged seizures', 'కిందపడటం వల్ల తల గాయాలు; ఎక్కువసేపు మూర్ఛలు', 'ಬೀಳುವುದರಿಂದ ತಲೆ ಗಾಯ; ದೀರ್ಘ ಸೆಳೆತ'],
  ['EEG, MRI brain, genetic tests', 'EEG, MRI బ్రెయిన్, జన్యు పరీక్షలు', 'EEG, MRI ಮೆದುಳು, ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ'],
  ['Specialist combination therapy, protective helmet, diet therapy or surgery options, school support', 'స్పెషలిస్ట్ కలయిక చికిత్స, రక్షణ హెల్మెట్, డైట్ థెరపీ లేదా సర్జరీ ఎంపికలు, పాఠశాల సహాయం', 'ತಜ್ಞರ ಸಂಯೋಜಿತ ಚಿಕಿತ್ಸೆ, ರಕ್ಷಣಾ ಹೆಲ್ಮೆಟ್, ಆಹಾರ ಚಿಕಿತ್ಸೆ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ, ಶಾಲಾ ಬೆಂಬಲ']);
SY('dravet', 'ep', ['Dravet syndrome', 'డ్రావెట్ సిండ్రోమ్', 'ಡ್ರಾವೆಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Genetic sodium-channel disorder (SCN1A) of the whole brain', 'జన్యు సోడియం చానెల్ లోపం (SCN1A), మొత్తం మెదడు', 'ಆನುವಂಶಿಕ ಸೋಡಿಯಂ ಚಾನೆಲ್ ದೋಷ (SCN1A), ಸಂಪೂರ್ಣ ಮೆದುಳು'],
  ['Inhibitory interneurons', 'నిరోధక ఇంటర్‌న్యూరాన్లు', 'ನಿರೋಧಕ ಇಂಟರ್‌ನ್ಯೂರಾನ್'],
  ['Long fever-triggered seizures in the first year + later many seizure types + developmental delay', 'మొదటి సంవత్సరంలో జ్వరంతో ఎక్కువసేపు మూర్ఛలు + తర్వాత అనేక రకాలు + అభివృద్ధి ఆలస్యం', 'ಮೊದಲ ವರ್ಷದಲ್ಲಿ ಜ್ವರದಿಂದ ದೀರ್ಘ ಸೆಳೆತ + ನಂತರ ಹಲವು ಪ್ರಕಾರ + ಬೆಳವಣಿಗೆ ವಿಳಂಬ'],
  ['Status epilepticus with fever or heat; some sodium-channel drugs can worsen it', 'జ్వరం/వేడితో స్టేటస్ ఎపిలెప్టికస్; కొన్ని సోడియం-చానెల్ మందులు పెంచవచ్చు', 'ಜ್ವರ/ಶಾಖದಿಂದ ಸ್ಟೇಟಸ್ ಎಪಿಲೆಪ್ಟಿಕಸ್; ಕೆಲವು ಸೋಡಿಯಂ-ಚಾನೆಲ್ ಔಷಧಿಗಳು ಹೆಚ್ಚಿಸಬಹುದು'],
  ['SCN1A genetic test, EEG', 'SCN1A జన్యు పరీక్ష, EEG', 'SCN1A ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ, EEG'], EP_CARE);
SY('landau', 'ep', ['Landau-Kleffner syndrome', 'లాండౌ-క్లెఫ్నర్ సిండ్రోమ్', 'ಲ್ಯಾಂಡೌ-ಕ್ಲೆಫ್ನರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Temporal language areas', 'టెంపోరల్ భాష ప్రాంతాలు', 'ಟೆಂಪೋರಲ್ ಭಾಷಾ ಪ್ರದೇಶ'],
  ['Auditory-language cortex', 'వినికిడి-భాష కార్టెక్స్', 'ಶ್ರವಣ-ಭಾಷಾ ಕಾರ್ಟೆಕ್ಸ್'],
  ['A child who spoke normally loses language understanding and speech + EEG spikes in sleep ± seizures', 'బాగా మాట్లాడే పిల్లవాడు భాష అర్థం చేసుకోవడం, మాట కోల్పోవడం + నిద్రలో EEG స్పైక్స్ ± మూర్ఛలు', 'ಚೆನ್ನಾಗಿ ಮಾತನಾಡುತ್ತಿದ್ದ ಮಗು ಭಾಷೆ ಅರ್ಥ ಮತ್ತು ಮಾತು ಕಳೆದುಕೊಳ್ಳುವುದು + ನಿದ್ರೆಯಲ್ಲಿ EEG ಸ್ಪೈಕ್ ± ಸೆಳೆತ'],
  ['Often mistaken for deafness or autism — needs sleep EEG', 'తరచు చెవుడు/ఆటిజం అనుకుంటారు — స్లీప్ EEG అవసరం', 'ಹಲವು ಬಾರಿ ಕಿವುಡು/ಆಟಿಸಂ ಎಂದು ತಪ್ಪಾಗಿ ತಿಳಿಯುತ್ತಾರೆ — ನಿದ್ರೆ EEG ಬೇಕು'],
  ['Hearing test, prolonged sleep EEG, MRI', 'వినికిడి పరీక్ష, సుదీర్ఘ స్లీప్ EEG, MRI', 'ಶ್ರವಣ ಪರೀಕ್ಷೆ, ದೀರ್ಘ ನಿದ್ರೆ EEG, MRI'],
  ['Specialist treatment, speech and language therapy, sign or visual communication', 'స్పెషలిస్ట్ చికిత్స, స్పీచ్ & భాష థెరపీ, సైగ/దృశ్య కమ్యూనికేషన్', 'ತಜ್ಞ ಚಿಕಿತ್ಸೆ, ಮಾತು ಮತ್ತು ಭಾಷಾ ಚಿಕಿತ್ಸೆ, ಸಂಜ್ಞೆ/ದೃಶ್ಯ ಸಂವಹನ']);
SY('sturgeweber', 'ep', ['Sturge-Weber syndrome', 'స్టర్జ్-వెబర్ సిండ్రోమ్', 'ಸ್ಟರ್ಜ್-ವೆಬರ್ ಸಿಂಡ್ರೋಮ್'],
  ['Leptomeninges over one hemisphere (abnormal vessels), skin of the face, eye', 'ఒక హెమిస్ఫియర్‌పై పొరలు (అసాధారణ రక్తనాళాలు), ముఖ చర్మం, కన్ను', 'ಒಂದು ಹೆಮಿಸ್ಫಿಯರ್ ಮೇಲಿನ ಪೊರೆ (ಅಸಾಮಾನ್ಯ ರಕ್ತನಾಳ), ಮುಖದ ಚರ್ಮ, ಕಣ್ಣು'],
  ['Cortex under the vascular malformation; V1 skin area', 'రక్తనాళ లోపం కింద కార్టెక్స్; V1 చర్మ భాగం', 'ರಕ್ತನಾಳ ದೋಷದ ಕೆಳಗಿನ ಕಾರ್ಟೆಕ್ಸ್; V1 ಚರ್ಮ'],
  ['Port-wine stain on forehead/eyelid + seizures + glaucoma; sometimes one-sided weakness', 'నుదురు/కనురెప్పపై పోర్ట్-వైన్ మచ్చ + మూర్ఛలు + గ్లాకోమా; కొన్నిసార్లు ఒక వైపు బలహీనత', 'ಹಣೆ/ರೆಪ್ಪೆಯ ಮೇಲೆ ಪೋರ್ಟ್-ವೈನ್ ಕಲೆ + ಸೆಳೆತ + ಗ್ಲಾಕೋಮಾ; ಕೆಲವೊಮ್ಮೆ ಒಂದು ಬದಿ ದೌರ್ಬಲ್ಯ'],
  ['Stroke-like episodes, rising eye pressure', 'స్ట్రోక్ లాంటి ఎపిసోడ్లు, కంటి ఒత్తిడి పెరగడం', 'ಸ್ಟ್ರೋಕ್‌ನಂತಹ ಘಟನೆ, ಕಣ್ಣಿನ ಒತ್ತಡ ಹೆಚ್ಚಳ'],
  ['Contrast MRI brain, eye-pressure checks, EEG', 'కాంట్రాస్ట్ MRI బ్రెయిన్, కంటి ఒత్తిడి చెక్, EEG', 'ಕಾಂಟ್ರಾಸ್ಟ್ MRI ಮೆದುಳು, ಕಣ್ಣಿನ ಒತ್ತಡ, EEG'],
  ['Seizure control, eye care, laser for the birthmark, developmental support', 'మూర్ఛ నియంత్రణ, కంటి సంరక్షణ, మచ్చకు లేజర్, అభివృద్ధి సహాయం', 'ಸೆಳೆತ ನಿಯಂತ್ರಣ, ಕಣ್ಣಿನ ಆರೈಕೆ, ಕಲೆಗೆ ಲೇಸರ್, ಬೆಳವಣಿಗೆ ಬೆಂಬಲ']);
SY('rett', 'ep', ['Rett syndrome', 'రెట్ సిండ్రోమ్', 'ರೆಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Genetic (MECP2) disorder of brain development, mostly girls', 'మెదడు అభివృద్ధి జన్యు లోపం (MECP2), ఎక్కువగా ఆడపిల్లలు', 'ಮೆದುಳು ಬೆಳವಣಿಗೆಯ ಆನುವಂಶಿಕ ದೋಷ (MECP2), ಹೆಚ್ಚಾಗಿ ಹೆಣ್ಣು ಮಕ್ಕಳು'],
  ['Widespread synapse function', 'విస్తృత సినాప్స్ పనితీరు', 'ವ್ಯಾಪಕ ಸಿನಾಪ್ಸ್ ಕಾರ್ಯ'],
  ['Normal early months, then loss of hand use and speech + hand-wringing + slowed head growth', 'మొదటి నెలలు సాధారణం, తర్వాత చేతుల వాడకం & మాట కోల్పోవడం + చేతులు నలపడం + తల పెరుగుదల మందగించడం', 'ಮೊದಲ ತಿಂಗಳು ಸಾಮಾನ್ಯ, ನಂತರ ಕೈ ಬಳಕೆ ಮತ್ತು ಮಾತು ನಷ್ಟ + ಕೈ ಹಿಸುಕುವುದು + ತಲೆ ಬೆಳವಣಿಗೆ ನಿಧಾನ'],
  ['Breathing pauses, seizures, heart rhythm issues, scoliosis', 'శ్వాస ఆగిపోవడం, మూర్ఛలు, గుండె లయ సమస్యలు, వెన్ను వంకర', 'ಉಸಿರು ನಿಲ್ಲುವಿಕೆ, ಸೆಳೆತ, ಹೃದಯ ಲಯ ಸಮಸ್ಯೆ, ಬೆನ್ನು ಬಾಗು'],
  ['MECP2 genetic test, EEG, ECG', 'MECP2 జన్యు పరీక్ష, EEG, ECG', 'MECP2 ಆನುವಂಶಿಕ ಪರೀಕ್ಷೆ, EEG, ECG'], EP_CARE);
SY('angelman', 'ep', ['Angelman syndrome', 'ఏంజెల్‌మన్ సిండ్రోమ్', 'ಏಂಜೆಲ್‌ಮನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Genetic (UBE3A, maternal chromosome 15) disorder', 'జన్యు లోపం (UBE3A, తల్లి క్రోమోజోమ్ 15)', 'ಆನುವಂಶಿಕ ದೋಷ (UBE3A, ತಾಯಿಯ ಕ್ರೋಮೋಸೋಮ್ 15)'],
  ['Widespread neuronal function', 'విస్తృత న్యూరాన్ పనితీరు', 'ವ್ಯಾಪಕ ನರಕೋಶ ಕಾರ್ಯ'],
  ['Severe speech delay + jerky, unsteady walk + frequent happy laughter + seizures', 'తీవ్ర మాట ఆలస్యం + తడబడే నడక + తరచు సంతోషంగా నవ్వడం + మూర్ఛలు', 'ತೀವ್ರ ಮಾತು ವಿಳಂಬ + ತೊದಲು ನಡಿಗೆ + ಆಗಾಗ ಸಂತೋಷದ ನಗು + ಸೆಳೆತ'],
  ['Difficult seizures, sleep problems, feeding issues', 'కష్టమైన మూర్ఛలు, నిద్ర సమస్యలు, ఆహార సమస్యలు', 'ಕಷ್ಟಕರ ಸೆಳೆತ, ನಿದ್ರೆ ಸಮಸ್ಯೆ, ಆಹಾರ ಸಮಸ್ಯೆ'],
  ['Chromosome 15 methylation test, EEG', 'క్రోమోజోమ్ 15 మిథైలేషన్ పరీక్ష, EEG', 'ಕ್ರೋಮೋಸೋಮ್ 15 ಮಿಥೈಲೇಶನ್ ಪರೀಕ್ಷೆ, EEG'], EP_CARE);
SY('tourette', 'ep', ['Tourette syndrome', 'టూరెట్ సిండ్రోమ్', 'ಟೂರೆಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Cortico-striato-thalamic circuits (basal ganglia)', 'కార్టికో-స్ట్రయాటో-థాలమిక్ సర్క్యూట్లు (బేసల్ గాంగ్లియా)', 'ಕಾರ್ಟಿಕೋ-ಸ್ಟ್ರಯಾಟೋ-ಥಾಲಮಿಕ್ ಸರ್ಕ್ಯೂಟ್ (ಬೇಸಲ್ ಗ್ಯಾಂಗ್ಲಿಯಾ)'],
  ['Dopamine-modulated motor loops', 'డోపమైన్ నియంత్రిత మోటార్ లూప్‌లు', 'ಡೋಪಮೈನ್ ನಿಯಂತ್ರಿತ ಮೋಟಾರ್ ಲೂಪ್'],
  ['Several motor tics + at least one vocal tic for over a year, starting in childhood; urge before tics', 'అనేక కదలిక టిక్స్ + కనీసం ఒక శబ్ద టిక్ ఏడాదికి పైగా, బాల్యంలో మొదలు; టిక్‌కు ముందు కోరిక', 'ಹಲವು ಚಲನೆ ಟಿಕ್ + ಕನಿಷ್ಠ ಒಂದು ಧ್ವನಿ ಟಿಕ್ ಒಂದು ವರ್ಷಕ್ಕೂ ಹೆಚ್ಚು, ಬಾಲ್ಯದಲ್ಲಿ ಆರಂಭ; ಟಿಕ್ ಮೊದಲು ತುಡಿತ'],
  ['Self-injurious tics, severe anxiety or depression', 'తనకు హాని చేసే టిక్స్, తీవ్ర ఆందోళన/డిప్రెషన్', 'ಸ್ವಯಂ ಹಾನಿಯ ಟಿಕ್, ತೀವ್ರ ಆತಂಕ/ಖಿನ್ನತೆ'],
  ['Clinical diagnosis; screen for ADHD and OCD', 'క్లినికల్ నిర్ధారణ; ADHD, OCD స్క్రీనింగ్', 'ಕ್ಲಿನಿಕಲ್ ನಿರ್ಣಯ; ADHD, OCD ಪರೀಕ್ಷೆ'],
  ['Education and school support, behavioural therapy (CBIT), medicines only if tics impair life', 'అవగాహన, పాఠశాల సహాయం, బిహేవియరల్ థెరపీ (CBIT), జీవితం ఇబ్బందైతేనే మందులు', 'ಅರಿವು, ಶಾಲಾ ಬೆಂಬಲ, ವರ್ತನಾ ಚಿಕಿತ್ಸೆ (CBIT), ಜೀವನಕ್ಕೆ ತೊಂದರೆಯಾದರೆ ಮಾತ್ರ ಔಷಧಿ']);

/* Cortical, memory & movement */
SY('wernicke', 'cm', ['Wernicke encephalopathy', 'వెర్నికే ఎన్సెఫలోపతి', 'ವೆರ್ನಿಕೆ ಎನ್ಸೆಫಲೋಪತಿ'],
  ['Mammillary bodies, thalamus, periaqueductal midbrain (thiamine/B1 lack)', 'మామిల్లరీ బాడీస్, థాలమస్, మిడ్‌బ్రెయిన్ (థయామిన్/B1 లోపం)', 'ಮಾಮಿಲ್ಲರಿ ಬಾಡಿ, ಥಾಲಮಸ್, ಮಿಡ್‌ಬ್ರೈನ್ (ಥಯಾಮಿನ್/B1 ಕೊರತೆ)'],
  ['Memory circuits, eye-movement nuclei, cerebellar vermis', 'జ్ఞాపక సర్క్యూట్లు, కంటి కదలిక న్యూక్లియై, సెరిబెల్లార్ వర్మిస్', 'ನೆನಪಿನ ಸರ್ಕ್ಯೂಟ್, ಕಣ್ಣಿನ ಚಲನೆ ನ್ಯೂಕ್ಲಿಯೈ, ಸೆರೆಬೆಲ್ಲಾರ್ ವರ್ಮಿಸ್'],
  ['Triad: confusion + unsteady walk + eye-movement problems (nystagmus, palsy)', 'త్రయం: గందరగోళం + తూలే నడక + కంటి కదలిక సమస్యలు', 'ತ್ರಯ: ಗೊಂದಲ + ತೂರಾಡುವ ನಡಿಗೆ + ಕಣ್ಣಿನ ಚಲನೆ ಸಮಸ್ಯೆ'],
  ['Alcohol use, severe vomiting, malnutrition, after weight-loss surgery — emergency', 'మద్యం, తీవ్ర వాంతులు, పోషకాహార లోపం, బరువు తగ్గించే సర్జరీ తర్వాత — అత్యవసరం', 'ಮದ್ಯ, ತೀವ್ರ ವಾಂತಿ, ಅಪೌಷ್ಟಿಕತೆ, ತೂಕ ಇಳಿಕೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ನಂತರ — ತುರ್ತು'],
  ['Clinical diagnosis; MRI brain; do not delay treatment for tests', 'క్లినికల్ నిర్ధారణ; MRI బ్రెయిన్; పరీక్షల కోసం చికిత్స ఆలస్యం చేయకూడదు', 'ಕ್ಲಿನಿಕಲ್ ನಿರ್ಣಯ; MRI ಮೆದುಳು; ಪರೀಕ್ಷೆಗಾಗಿ ಚಿಕಿತ್ಸೆ ತಡಮಾಡಬಾರದು'],
  ['Hospital IV thiamine before glucose, nutrition, alcohol support', 'ఆసుపత్రిలో గ్లూకోజ్ ముందు IV థయామిన్, పోషణ, మద్యం మానే సహాయం', 'ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಮೊದಲು IV ಥಯಾಮಿನ್, ಪೋಷಣೆ, ಮದ್ಯ ಬಿಡುವ ಬೆಂಬಲ']);
SY('korsakoff', 'cm', ['Korsakoff syndrome', 'కోర్సకాఫ్ సిండ్రోమ్', 'ಕೋರ್ಸಕಾಫ್ ಸಿಂಡ್ರೋಮ್'],
  ['Mammillary bodies and medial thalamus (chronic thiamine lack)', 'మామిల్లరీ బాడీస్, మధ్య థాలమస్ (దీర్ఘ థయామిన్ లోపం)', 'ಮಾಮಿಲ್ಲರಿ ಬಾಡಿ, ಮಧ್ಯ ಥಾಲಮಸ್ (ದೀರ್ಘ ಥಯಾಮಿನ್ ಕೊರತೆ)'],
  ['Papez memory circuit', 'పాపెజ్ జ్ఞాపక సర్క్యూట్', 'ಪಾಪೆಜ್ ನೆನಪಿನ ಸರ್ಕ್ಯೂಟ್'],
  ['Cannot form new memories + gaps in old memories + confabulation (filling gaps with made-up stories)', 'కొత్త జ్ఞాపకాలు ఏర్పడవు + పాత జ్ఞాపకాల్లో ఖాళీలు + కల్పిత కథలతో నింపడం', 'ಹೊಸ ನೆನಪು ಮೂಡದು + ಹಳೆಯ ನೆನಪಿನಲ್ಲಿ ಖಾಲಿ + ಕಲ್ಪಿತ ಕಥೆ ಸೇರಿಸುವುದು'],
  ['Untreated Wernicke signs; continued drinking', 'చికిత్స లేని వెర్నికే లక్షణాలు; మద్యం కొనసాగించడం', 'ಚಿಕಿತ್ಸೆ ಇಲ್ಲದ ವೆರ್ನಿಕೆ ಲಕ್ಷಣ; ಮದ್ಯ ಮುಂದುವರಿಕೆ'],
  ['Memory testing, MRI, nutrition labs', 'జ్ఞాపక పరీక్ష, MRI, పోషణ ల్యాబ్స్', 'ನೆನಪು ಪರೀಕ್ಷೆ, MRI, ಪೋಷಣೆ ಪರೀಕ್ಷೆ'],
  ['Thiamine as prescribed, alcohol abstinence, memory aids, structured routine', 'డాక్టర్ సూచనతో థయామిన్, మద్యం పూర్తిగా మానడం, జ్ఞాపక సాధనాలు, క్రమబద్ధ దినచర్య', 'ವೈದ್ಯರ ಸೂಚನೆಯಂತೆ ಥಯಾಮಿನ್, ಮದ್ಯ ಸಂಪೂರ್ಣ ತ್ಯಾಗ, ನೆನಪು ಸಾಧನ, ಕ್ರಮಬದ್ಧ ದಿನಚರಿ']);
SY('kluver', 'cm', ['Klüver-Bucy syndrome', 'క్లూవర్-బ్యూసీ సిండ్రోమ్', 'ಕ್ಲೂವರ್-ಬ್ಯೂಸಿ ಸಿಂಡ್ರೋಮ್'],
  ['Both anterior temporal lobes / amygdalae', 'రెండు ముందు టెంపోరల్ లోబ్స్ / అమిగ్డలాలు', 'ಎರಡೂ ಮುಂಭಾಗದ ಟೆಂಪೋರಲ್ ಹಾಲೆ / ಅಮಿಗ್ಡಲಾ'],
  ['Limbic system', 'లింబిక్ వ్యవస్థ', 'ಲಿಂಬಿಕ್ ವ್ಯವಸ್ಥೆ'],
  ['Loss of fear + putting objects in the mouth + overeating + disinhibited behaviour + visual agnosia', 'భయం లేకపోవడం + వస్తువులు నోట్లో పెట్టడం + అతిగా తినడం + నియంత్రణ లేని ప్రవర్తన + చూసినవి గుర్తించలేకపోవడం', 'ಭಯವಿಲ್ಲದಿರುವುದು + ವಸ್ತು ಬಾಯಿಗೆ ಹಾಕುವುದು + ಅತಿಯಾಗಿ ತಿನ್ನುವುದು + ನಿಯಂತ್ರಣವಿಲ್ಲದ ವರ್ತನೆ + ದೃಶ್ಯ ಅಗ್ನೋಸಿಯಾ'],
  ['After herpes encephalitis or head injury — check for infection', 'హెర్పిస్ ఎన్సెఫలైటిస్ లేదా తల గాయం తర్వాత — ఇన్ఫెక్షన్ చెక్', 'ಹರ್ಪಿಸ್ ಎನ್ಸೆಫಲೈಟಿಸ್ ಅಥವಾ ತಲೆ ಗಾಯದ ನಂತರ — ಸೋಂಕು ಪರೀಕ್ಷೆ'],
  ['MRI brain, EEG, lumbar puncture if infection suspected', 'MRI బ్రెయిన్, EEG, ఇన్ఫెక్షన్ అనుమానమైతే లంబార్ పంక్చర్', 'MRI ಮೆದುಳು, EEG, ಸೋಂಕು ಸಂಶಯವಾದರೆ ಲಂಬಾರ್ ಪಂಕ್ಚರ್'],
  ['Treat the cause, safe supervised environment, behavioural support', 'కారణానికి చికిత్స, సురక్షిత పర్యవేక్షణ, ప్రవర్తన సహాయం', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ, ಸುರಕ್ಷಿತ ಮೇಲ್ವಿಚಾರಣೆ, ವರ್ತನಾ ಬೆಂಬಲ']);
SY('balint', 'cm', ['Balint syndrome', 'బాలింట్ సిండ్రోమ్', 'ಬಾಲಿಂಟ್ ಸಿಂಡ್ರೋಮ್'],
  ['Both parieto-occipital lobes', 'రెండు పెరైటో-ఆక్సిపిటల్ లోబ్స్', 'ಎರಡೂ ಪೆರೈಟೋ-ಆಕ್ಸಿಪಿಟಲ್ ಹಾಲೆ'],
  ['Dorsal visual stream ("where" pathway)', 'డోర్సల్ దృశ్య మార్గం ("ఎక్కడ" మార్గం)', 'ಡೋರ್ಸಲ್ ದೃಶ್ಯ ಮಾರ್ಗ ("ಎಲ್ಲಿ" ಮಾರ್ಗ)'],
  ['Triad: sees only one object at a time + cannot reach accurately under vision + cannot shift gaze at will', 'త్రయం: ఒకేసారి ఒక వస్తువే కనిపించడం + చూస్తూ సరిగా అందుకోలేకపోవడం + కోరుకున్నట్టు చూపు మార్చలేకపోవడం', 'ತ್ರಯ: ಒಮ್ಮೆಗೆ ಒಂದೇ ವಸ್ತು ಕಾಣುವುದು + ನೋಡಿ ಸರಿಯಾಗಿ ಹಿಡಿಯಲಾಗದು + ಇಚ್ಛೆಯಂತೆ ನೋಟ ಬದಲಿಸಲಾಗದು'],
  ['Sudden onset — stroke between artery territories', 'అకస్మాత్తు — ధమని ప్రాంతాల మధ్య స్ట్రోక్', 'ಹಠಾತ್ — ಅಪಧಮನಿ ಪ್ರದೇಶಗಳ ನಡುವಿನ ಸ್ಟ್ರೋಕ್'],
  ['MRI brain, vascular studies, cognitive testing', 'MRI బ్రెయిన్, రక్తనాళ పరీక్షలు, జ్ఞాన పరీక్షలు', 'MRI ಮೆದುಳು, ರಕ್ತನಾಳ ಪರೀಕ್ಷೆ, ಅರಿವಿನ ಪರೀಕ್ಷೆ'],
  ['Treat the cause, occupational therapy and visual rehab, home safety', 'కారణానికి చికిత్స, ఆక్యుపేషనల్ థెరపీ, దృష్టి రీహాబ్, ఇంటి భద్రత', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ, ಆಕ್ಯುಪೇಷನಲ್ ಚಿಕಿತ್ಸೆ, ದೃಷ್ಟಿ ಪುನರ್ವಸತಿ, ಮನೆ ಸುರಕ್ಷತೆ']);
SY('anton', 'cm', ['Anton syndrome', 'యాంటన్ సిండ్రోమ్', 'ಆಂಟನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Both occipital lobes (cortical blindness)', 'రెండు ఆక్సిపిటల్ లోబ్స్ (కార్టికల్ అంధత్వం)', 'ಎರಡೂ ಆಕ್ಸಿಪಿಟಲ್ ಹಾಲೆ (ಕಾರ್ಟಿಕಲ್ ಅಂಧತ್ವ)'],
  ['Primary visual cortex — posterior cerebral arteries', 'ప్రాథమిక దృష్టి కార్టెక్స్ — పోస్టీరియర్ సెరిబ్రల్ ధమనులు', 'ಪ್ರಾಥಮಿಕ ದೃಷ್ಟಿ ಕಾರ್ಟೆಕ್ಸ್ — ಪೋಸ್ಟೀರಿಯರ್ ಸೆರೆಬ್ರಲ್ ಅಪಧಮನಿ'],
  ['Blind but denies being blind + describes things not there + pupils still react', 'చూపు లేకున్నా లేదని ఒప్పుకోరు + లేని వాటిని వివరిస్తారు + కనుపాపలు స్పందిస్తాయి', 'ಅಂಧರಾದರೂ ಒಪ್ಪಿಕೊಳ್ಳರು + ಇಲ್ಲದ್ದನ್ನು ವಿವರಿಸುವುದು + ಪಾಪೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ'],
  ['Sudden vision loss — basilar/PCA stroke, call 108', 'అకస్మాత్తుగా చూపు పోవడం — బేసిలార్/PCA స్ట్రోక్, 108', 'ಹಠಾತ್ ದೃಷ್ಟಿ ನಷ್ಟ — ಬೇಸಿಲಾರ್/PCA ಸ್ಟ್ರೋಕ್, 108'], STROKE_WORK,
  ['Treat the cause, safety (falls), visual rehabilitation', 'కారణానికి చికిత్స, భద్రత (పడిపోకుండా), దృష్టి రీహాబ్', 'ಕಾರಣಕ್ಕೆ ಚಿಕಿತ್ಸೆ, ಸುರಕ್ಷತೆ (ಬೀಳದಂತೆ), ದೃಷ್ಟಿ ಪುನರ್ವಸತಿ']);
SY('alienhand', 'cm', ['Alien hand syndrome', 'ఏలియన్ హ్యాండ్ సిండ్రోమ్', 'ಏಲಿಯನ್ ಹ್ಯಾಂಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['Corpus callosum, medial frontal lobe or parietal lobe', 'కార్పస్ కల్లోసమ్, మధ్య ఫ్రంటల్ లోబ్ లేదా పెరైటల్ లోబ్', 'ಕಾರ್ಪಸ್ ಕ್ಯಾಲೋಸಮ್, ಮಧ್ಯ ಫ್ರಂಟಲ್ ಅಥವಾ ಪೆರೈಟಲ್ ಹಾಲೆ'],
  ['Inter-hemispheric and supplementary motor connections', 'హెమిస్ఫియర్ల మధ్య & సప్లిమెంటరీ మోటార్ కనెక్షన్లు', 'ಹೆಮಿಸ್ಫಿಯರ್ ನಡುವಿನ ಮತ್ತು ಸಪ್ಲಿಮೆಂಟರಿ ಮೋಟಾರ್ ಸಂಪರ್ಕ'],
  ['One hand acts on its own (grabbing, undoing the other hand) and feels "not mine"', 'ఒక చేయి సొంతంగా పనిచేస్తుంది (పట్టుకోవడం, మరో చేతి పని చెడగొట్టడం), "నాది కాదు" అనిపిస్తుంది', 'ಒಂದು ಕೈ ತಾನೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ (ಹಿಡಿಯುವುದು, ಇನ್ನೊಂದು ಕೈ ಕೆಲಸ ಹಾಳುಮಾಡುವುದು), "ನನ್ನದಲ್ಲ" ಎನಿಸುತ್ತದೆ'],
  ['New onset — stroke, tumour or degenerative disease need review', 'కొత్తగా వస్తే — స్ట్రోక్, ట్యూమర్, క్షీణ వ్యాధి కోసం పరీక్ష', 'ಹೊಸದಾಗಿ ಬಂದರೆ — ಸ್ಟ್ರೋಕ್, ಗಡ್ಡೆ, ಕ್ಷೀಣ ಕಾಯಿಲೆ ಪರೀಕ್ಷೆ'],
  ['MRI brain', 'MRI బ్రెయిన్', 'MRI ಮೆದುಳು'],
  ['Occupational therapy, giving the hand a task to hold, safety strategies', 'ఆక్యుపేషనల్ థెరపీ, ఆ చేతికి పట్టుకోవడానికి వస్తువు ఇవ్వడం, భద్రతా పద్ధతులు', 'ಆಕ್ಯುಪೇಷನಲ್ ಚಿಕಿತ್ಸೆ, ಆ ಕೈಗೆ ಹಿಡಿಯಲು ವಸ್ತು ಕೊಡುವುದು, ಸುರಕ್ಷತಾ ಕ್ರಮ']);
SY('rls', 'cm', ['Restless legs syndrome (RLS)', 'రెస్ట్‌లెస్ లెగ్స్ సిండ్రోమ్ (RLS)', 'ರೆಸ್ಟ್‌ಲೆಸ್ ಲೆಗ್ಸ್ ಸಿಂಡ್ರೋಮ್ (RLS)'],
  ['Brain dopamine and iron handling (often no visible lesion)', 'మెదడులో డోపమైన్, ఐరన్ నిర్వహణ (తరచు కనిపించే లోపం ఉండదు)', 'ಮೆದುಳಿನ ಡೋಪಮೈನ್ ಮತ್ತು ಕಬ್ಬಿಣ ನಿರ್ವಹಣೆ (ಹಲವು ಬಾರಿ ಕಾಣುವ ದೋಷವಿಲ್ಲ)'],
  ['Dopaminergic sensorimotor pathways', 'డోపమినర్జిక్ సెన్సరీ-మోటార్ మార్గాలు', 'ಡೋಪಮಿನರ್ಜಿಕ್ ಸಂವೇದಿ-ಮೋಟಾರ್ ಮಾರ್ಗ'],
  ['Urge to move the legs + worse at rest + worse in the evening/night + relieved by moving', 'కాళ్ళు కదపాలనే కోరిక + విశ్రాంతిలో ఎక్కువ + సాయంత్రం/రాత్రి ఎక్కువ + కదిలిస్తే తగ్గడం', 'ಕಾಲು ಚಲಿಸುವ ತುಡಿತ + ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಹೆಚ್ಚು + ಸಂಜೆ/ರಾತ್ರಿ ಹೆಚ್ಚು + ಚಲಿಸಿದರೆ ಕಡಿಮೆ'],
  ['Symptoms getting worse and earlier on dopamine drugs (augmentation)', 'డోపమైన్ మందులపై లక్షణాలు పెరిగి ముందుగానే రావడం (ఆగ్మెంటేషన్)', 'ಡೋಪಮೈನ್ ಔಷಧಿಯಲ್ಲಿ ಲಕ್ಷಣ ಹೆಚ್ಚಿ ಬೇಗ ಬರುವುದು (ಆಗ್ಮೆಂಟೇಶನ್)'],
  ['Ferritin and iron studies, kidney function, sugar', 'ఫెరిటిన్, ఐరన్ పరీక్షలు, కిడ్నీ పనితీరు, షుగర్', 'ಫೆರಿಟಿನ್, ಕಬ್ಬಿಣ ಪರೀಕ್ಷೆ, ಕಿಡ್ನಿ ಕಾರ್ಯ, ಸಕ್ಕರೆ'],
  ['Iron if low (as prescribed), sleep routine, less caffeine/alcohol, leg stretches and massage', 'తక్కువైతే ఐరన్ (డాక్టర్ సూచన), నిద్ర దినచర్య, కాఫీ/మద్యం తగ్గించడం, కాళ్ళ స్ట్రెచ్, మసాజ్', 'ಕಡಿಮೆಯಾದರೆ ಕಬ್ಬಿಣ (ವೈದ್ಯರ ಸೂಚನೆ), ನಿದ್ರೆ ದಿನಚರಿ, ಕಾಫಿ/ಮದ್ಯ ಕಡಿಮೆ, ಕಾಲು ಸ್ಟ್ರೆಚ್, ಮಸಾಜ್']);
SY('stiffperson', 'cm', ['Stiff-person syndrome', 'స్టిఫ్-పర్సన్ సిండ్రోమ్', 'ಸ್ಟಿಫ್-ಪರ್ಸನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Spinal cord and brainstem inhibitory (GABA) neurons — autoimmune', 'వెన్నుపాము, బ్రెయిన్‌స్టెమ్ నిరోధక (GABA) న్యూరాన్లు — ఆటోఇమ్యూన్', 'ಬೆನ್ನುಹುರಿ, ಬ್ರೈನ್‌ಸ್ಟೆಮ್ ನಿರೋಧಕ (GABA) ನರಕೋಶ — ಆಟೋಇಮ್ಯೂನ್'],
  ['GABAergic inhibition (anti-GAD antibodies)', 'GABA నిరోధం (యాంటీ-GAD యాంటీబాడీలు)', 'GABA ನಿರೋಧ (ಆ್ಯಂಟಿ-GAD ಪ್ರತಿಕಾಯ)'],
  ['Stiff trunk and legs + painful spasms set off by noise, touch or stress + fear of falling', 'శరీరం, కాళ్ళు బిగుసుకోవడం + శబ్దం/స్పర్శ/ఒత్తిడితో నొప్పి స్పాజమ్స్ + పడిపోతామనే భయం', 'ದೇಹ, ಕಾಲು ಬಿಗಿತ + ಶಬ್ದ/ಸ್ಪರ್ಶ/ಒತ್ತಡದಿಂದ ನೋವಿನ ಸ್ಪಾಸಮ್ + ಬೀಳುವ ಭಯ'],
  ['Severe spasms affecting breathing; sudden stopping of medicines', 'శ్వాసపై ప్రభావం చూపే తీవ్ర స్పాజమ్స్; మందులు ఒక్కసారిగా ఆపడం', 'ಉಸಿರಾಟದ ಮೇಲೆ ಪರಿಣಾಮದ ತೀವ್ರ ಸ್ಪಾಸಮ್; ಔಷಧಿ ಹಠಾತ್ ನಿಲ್ಲಿಸುವುದು'],
  ['Anti-GAD antibodies, EMG (continuous muscle activity)', 'యాంటీ-GAD యాంటీబాడీలు, EMG (నిరంతర కండర చర్య)', 'ಆ್ಯಂಟಿ-GAD ಪ್ರತಿಕಾಯ, EMG (ನಿರಂತರ ಸ್ನಾಯು ಚಟುವಟಿಕೆ)'],
  ['Specialist GABA-boosting and immune treatment, physiotherapy, fall prevention', 'స్పెషలిస్ట్ GABA పెంచే & రోగనిరోధక చికిత్స, ఫిజియో, పడిపోకుండా జాగ్రత్త', 'ತಜ್ಞರ GABA ಹೆಚ್ಚಿಸುವ ಮತ್ತು ರೋಗನಿರೋಧಕ ಚಿಕಿತ್ಸೆ, ಫಿಸಿಯೋ, ಬೀಳದಂತೆ ಎಚ್ಚರ']);

/* Autonomic & acute */
SY('pots', 'au', ['Postural orthostatic tachycardia syndrome (POTS)', 'POTS (నిలబడితే గుండె వేగం పెరిగే సిండ్రోమ్)', 'POTS (ನಿಂತಾಗ ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚುವ ಸಿಂಡ್ರೋಮ್)'],
  ['Autonomic nervous system (often small-fibre or after infection)', 'స్వయంచాలిత నాడీ వ్యవస్థ (తరచు చిన్న ఫైబర్లు లేదా ఇన్ఫెక్షన్ తర్వాత)', 'ಸ್ವಯಂಚಾಲಿತ ನರಮಂಡಲ (ಹಲವು ಬಾರಿ ಸಣ್ಣ ನಾರು ಅಥವಾ ಸೋಂಕಿನ ನಂತರ)'],
  ['Sympathetic control of blood vessels and heart rate', 'రక్తనాళాలు, గుండె వేగంపై సింపథెటిక్ నియంత్రణ', 'ರಕ್ತನಾಳ ಮತ್ತು ಹೃದಯ ಬಡಿತದ ಸಿಂಪಥೆಟಿಕ್ ನಿಯಂತ್ರಣ'],
  ['Heart rate rises 30+ beats on standing (40+ in teens) + dizziness + fatigue + brain fog, without BP drop', 'నిలబడితే గుండె వేగం 30+ పెరగడం (టీనేజ్‌లో 40+) + తల తిరగడం + అలసట + బ్రెయిన్ ఫాగ్, BP తగ్గకుండా', 'ನಿಂತಾಗ ಹೃದಯ ಬಡಿತ 30+ ಹೆಚ್ಚು (ಹದಿಹರೆಯದಲ್ಲಿ 40+) + ತಲೆ ತಿರುಗು + ಆಯಾಸ + ಮೆದುಳಿನ ಮಂಜು, BP ಇಳಿಯದೆ'],
  ['Fainting with injury, chest pain, palpitations at rest', 'గాయంతో మూర్ఛపోవడం, ఛాతీ నొప్పి, విశ్రాంతిలో గుండె దడ', 'ಗಾಯದೊಂದಿಗೆ ಮೂರ್ಛೆ, ಎದೆ ನೋವು, ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಎದೆ ಬಡಿತ'],
  ['Active stand or tilt-table test, ECG, blood count, thyroid', 'యాక్టివ్ స్టాండ్ లేదా టిల్ట్-టేబుల్ పరీక్ష, ECG, రక్త పరీక్ష, థైరాయిడ్', 'ಆ್ಯಕ್ಟಿವ್ ಸ್ಟ್ಯಾಂಡ್ ಅಥವಾ ಟಿಲ್ಟ್-ಟೇಬಲ್, ECG, ರಕ್ತ ಪರೀಕ್ಷೆ, ಥೈರಾಯ್ಡ್'],
  ['More fluids and salt if advised, compression stockings, graded recumbent exercise', 'డాక్టర్ సూచిస్తే ఎక్కువ నీరు & ఉప్పు, కంప్రెషన్ సాక్స్, పడుకుని చేసే క్రమమైన వ్యాయామం', 'ವೈದ್ಯರು ಸೂಚಿಸಿದರೆ ಹೆಚ್ಚು ನೀರು ಮತ್ತು ಉಪ್ಪು, ಕಂಪ್ರೆಷನ್ ಸಾಕ್ಸ್, ಮಲಗಿ ಮಾಡುವ ಕ್ರಮೇಣ ವ್ಯಾಯಾಮ']);
SY('crps', 'au', ['Complex regional pain syndrome (CRPS)', 'కాంప్లెక్స్ రీజినల్ పెయిన్ సిండ్రోమ్ (CRPS)', 'ಕಾಂಪ್ಲೆಕ್ಸ್ ರೀಜನಲ್ ಪೇನ್ ಸಿಂಡ್ರೋಮ್ (CRPS)'],
  ['Peripheral and central pain pathways of one limb, usually after injury', 'గాయం తర్వాత ఒక అవయవ నొప్పి మార్గాలు (పరిధీయ & కేంద్ర)', 'ಗಾಯದ ನಂತರ ಒಂದು ಅಂಗದ ನೋವಿನ ಮಾರ್ಗಗಳು (ಬಾಹ್ಯ ಮತ್ತು ಕೇಂದ್ರ)'],
  ['Small nerve fibres, autonomic and central sensitisation', 'చిన్న నరాల ఫైబర్లు, స్వయంచాలిత & కేంద్ర సెన్సిటైజేషన్', 'ಸಣ್ಣ ನರ ನಾರು, ಸ್ವಯಂಚಾಲಿತ ಮತ್ತು ಕೇಂದ್ರ ಸಂವೇದೀಕರಣ'],
  ['Pain far worse than the injury + swelling + colour/temperature/sweat changes + stiffness', 'గాయం కంటే చాలా ఎక్కువ నొప్పి + వాపు + రంగు/వేడి/చెమట మార్పులు + బిగుసుకోవడం', 'ಗಾಯಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು ನೋವು + ಊತ + ಬಣ್ಣ/ತಾಪ/ಬೆವರು ಬದಲಾವಣೆ + ಬಿಗಿತ'],
  ['Spreading pain, skin changes or infection signs', 'వ్యాపించే నొప్పి, చర్మ మార్పులు, ఇన్ఫెక్షన్ సంకేతాలు', 'ಹರಡುವ ನೋವು, ಚರ್ಮ ಬದಲಾವಣೆ, ಸೋಂಕಿನ ಚಿಹ್ನೆ'],
  ['Clinical (Budapest) criteria; X-ray/bone scan to exclude other causes', 'క్లినికల్ (బుడాపెస్ట్) ప్రమాణాలు; ఇతర కారణాల కోసం ఎక్స్‌రే/బోన్ స్కాన్', 'ಕ್ಲಿನಿಕಲ್ (ಬುಡಾಪೆಸ್ಟ್) ಮಾನದಂಡ; ಇತರ ಕಾರಣಕ್ಕೆ ಎಕ್ಸ್‌ರೇ/ಬೋನ್ ಸ್ಕ್ಯಾನ್'],
  ['Early gentle movement and physiotherapy, graded motor imagery, pain education, pain-specialist care', 'త్వరగా మెల్లని కదలికలు & ఫిజియో, గ్రేడెడ్ మోటార్ ఇమేజరీ, నొప్పి అవగాహన, పెయిన్ స్పెషలిస్ట్', 'ಬೇಗ ಮೃದು ಚಲನೆ ಮತ್ತು ಫಿಸಿಯೋ, ಗ್ರೇಡೆಡ್ ಮೋಟಾರ್ ಇಮೇಜರಿ, ನೋವಿನ ಅರಿವು, ನೋವು ತಜ್ಞರು']);
SY('nms', 'au', ['Neuroleptic malignant syndrome (NMS)', 'న్యూరోలెప్టిక్ మాలిగ్నెంట్ సిండ్రోమ్ (NMS)', 'ನ್ಯೂರೋಲೆಪ್ಟಿಕ್ ಮಾಲಿಗ್ನೆಂಟ್ ಸಿಂಡ್ರೋಮ್ (NMS)'],
  ['Central dopamine blockade (basal ganglia, hypothalamus)', 'కేంద్ర డోపమైన్ అడ్డంకి (బేసల్ గాంగ్లియా, హైపోథాలమస్)', 'ಕೇಂದ್ರ ಡೋಪಮೈನ್ ತಡೆ (ಬೇಸಲ್ ಗ್ಯಾಂಗ್ಲಿಯಾ, ಹೈಪೋಥಾಲಮಸ್)'],
  ['Dopamine D2 pathways', 'డోపమైన్ D2 మార్గాలు', 'ಡೋಪಮೈನ್ D2 ಮಾರ್ಗ'],
  ['After antipsychotics or stopping Parkinson drugs: high fever + "lead-pipe" rigidity + confusion + unstable BP/pulse', 'యాంటీసైకోటిక్స్ లేదా పార్కిన్సన్ మందులు ఆపిన తర్వాత: అధిక జ్వరం + గట్టి బిగుసు + గందరగోళం + BP/నాడి అస్థిరం', 'ಆ್ಯಂಟಿಸೈಕೋಟಿಕ್ ಅಥವಾ ಪಾರ್ಕಿನ್ಸನ್ ಔಷಧಿ ನಿಲ್ಲಿಸಿದ ನಂತರ: ಹೆಚ್ಚು ಜ್ವರ + ಗಟ್ಟಿ ಬಿಗಿತ + ಗೊಂದಲ + BP/ನಾಡಿ ಅಸ್ಥಿರ'],
  ['Life-threatening — call 108, stop nothing on your own but tell doctors all medicines', 'ప్రాణాపాయం — 108; సొంతంగా ఏ మందూ ఆపకండి, అన్ని మందులు డాక్టర్లకు చెప్పండి', 'ಪ್ರಾಣಾಪಾಯ — 108; ಸ್ವಂತವಾಗಿ ಔಷಧಿ ನಿಲ್ಲಿಸಬೇಡಿ, ಎಲ್ಲಾ ಔಷಧಿ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ'],
  ['CK (very high), kidney function, white cell count, infection screen', 'CK (చాలా ఎక్కువ), కిడ్నీ పనితీరు, తెల్ల రక్తకణాలు, ఇన్ఫెక్షన్ స్క్రీనింగ్', 'CK (ತುಂಬಾ ಹೆಚ್ಚು), ಕಿಡ್ನಿ ಕಾರ್ಯ, ಬಿಳಿ ರಕ್ತಕಣ, ಸೋಂಕು ಪರೀಕ್ಷೆ'],
  ['ICU: stopping the cause under doctors, cooling, fluids, specialist drug treatment', 'ICU: డాక్టర్ల పర్యవేక్షణలో కారణం ఆపడం, చల్లబరచడం, ద్రవాలు, స్పెషలిస్ట్ చికిత్స', 'ICU: ವೈದ್ಯರ ನಿಗಾದಲ್ಲಿ ಕಾರಣ ನಿಲ್ಲಿಸುವುದು, ತಂಪಾಗಿಸುವುದು, ದ್ರವ, ತಜ್ಞ ಚಿಕಿತ್ಸೆ']);
SY('serotonin', 'au', ['Serotonin syndrome', 'సెరోటోనిన్ సిండ్రోమ్', 'ಸೆರೋಟೋನಿನ್ ಸಿಂಡ್ರೋಮ್'],
  ['Excess serotonin in brain and spinal cord', 'మెదడు, వెన్నుపాములో అధిక సెరోటోనిన్', 'ಮೆದುಳು, ಬೆನ್ನುಹುರಿಯಲ್ಲಿ ಅತಿಯಾದ ಸೆರೋಟೋನಿನ್'],
  ['Serotonergic (5-HT) pathways', 'సెరోటోనెర్జిక్ (5-HT) మార్గాలు', 'ಸೆರೋಟೋನರ್ಜಿಕ್ (5-HT) ಮಾರ್ಗ'],
  ['Within hours of a new/higher serotonin drug: agitation + clonus and twitching (legs) + fever, sweating, diarrhoea', 'కొత్త/ఎక్కువ సెరోటోనిన్ మందు తర్వాత గంటల్లో: ఆందోళన + క్లోనస్, కండరాల అదురు (కాళ్ళు) + జ్వరం, చెమట, విరేచనాలు', 'ಹೊಸ/ಹೆಚ್ಚು ಸೆರೋಟೋನಿನ್ ಔಷಧಿಯ ಗಂಟೆಗಳಲ್ಲಿ: ಉದ್ವೇಗ + ಕ್ಲೋನಸ್, ಸ್ನಾಯು ಸೆಳೆತ (ಕಾಲು) + ಜ್ವರ, ಬೆವರು, ಅತಿಸಾರ'],
  ['High fever, rigidity or seizures — emergency 108', 'అధిక జ్వరం, బిగుసుకోవడం, మూర్ఛ — అత్యవసరం 108', 'ಹೆಚ್ಚು ಜ್ವರ, ಬಿಗಿತ, ಸೆಳೆತ — ತುರ್ತು 108'],
  ['Clinical (Hunter criteria) with full medicine list; bloods to exclude other causes', 'క్లినికల్ (హంటర్ ప్రమాణాలు) + మొత్తం మందుల జాబితా; ఇతర కారణాలకు రక్త పరీక్షలు', 'ಕ್ಲಿನಿಕಲ್ (ಹಂಟರ್ ಮಾನದಂಡ) + ಸಂಪೂರ್ಣ ಔಷಧಿ ಪಟ್ಟಿ; ಇತರ ಕಾರಣಕ್ಕೆ ರಕ್ತ ಪರೀಕ್ಷೆ'],
  ['Hospital care: stop serotonergic drugs under doctors, cooling, sedation, antidote if needed', 'ఆసుపత్రి: డాక్టర్ల పర్యవేక్షణలో సెరోటోనిన్ మందులు ఆపడం, చల్లబరచడం, అవసరమైతే విరుగుడు', 'ಆಸ್ಪತ್ರೆ: ವೈದ್ಯರ ನಿಗಾದಲ್ಲಿ ಸೆರೋಟೋನಿನ್ ಔಷಧಿ ನಿಲ್ಲಿಸುವುದು, ತಂಪಾಗಿಸುವುದು, ಅಗತ್ಯವಿದ್ದರೆ ಪ್ರತಿವಿಷ']);
SY('reye', 'au', ['Reye syndrome', 'రేయ్ సిండ్రోమ్', 'ರೇಯ್ ಸಿಂಡ್ರೋಮ್'],
  ['Brain swelling with liver injury (mitochondrial)', 'లివర్ గాయంతో మెదడు వాపు (మైటోకాండ్రియల్)', 'ಯಕೃತ್ ಗಾಯದೊಂದಿಗೆ ಮೆದುಳಿನ ಊತ (ಮೈಟೋಕಾಂಡ್ರಿಯಲ್)'],
  ['Whole brain (raised pressure)', 'మొత్తం మెదడు (పెరిగిన ఒత్తిడి)', 'ಸಂಪೂರ್ಣ ಮೆದುಳು (ಹೆಚ್ಚಿದ ಒತ್ತಡ)'],
  ['Child recovering from flu or chickenpox, often after aspirin: persistent vomiting + confusion + drowsiness or seizures', 'ఫ్లూ/చికెన్‌పాక్స్ నుండి కోలుకుంటున్న పిల్లలు, తరచు ఆస్పిరిన్ తర్వాత: ఆగని వాంతులు + గందరగోళం + మగత/మూర్ఛ', 'ಫ್ಲೂ/ಚಿಕನ್‌ಪಾಕ್ಸ್‌ನಿಂದ ಚೇತರಿಸುತ್ತಿರುವ ಮಗು, ಹಲವು ಬಾರಿ ಆಸ್ಪಿರಿನ್ ನಂತರ: ನಿಲ್ಲದ ವಾಂತಿ + ಗೊಂದಲ + ಮಂಪರು/ಸೆಳೆತ'],
  ['Emergency — call 108. Never give aspirin to children under 16 unless a doctor says so', 'అత్యవసరం — 108. డాక్టర్ చెప్పకుండా 16 ఏళ్ళలోపు పిల్లలకు ఆస్పిరిన్ ఇవ్వకండి', 'ತುರ್ತು — 108. ವೈದ್ಯರು ಹೇಳದೆ 16 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಆಸ್ಪಿರಿನ್ ಕೊಡಬೇಡಿ'],
  ['Liver tests, ammonia, blood sugar, CT/MRI, metabolic screen', 'లివర్ పరీక్షలు, అమ్మోనియా, షుగర్, CT/MRI, మెటబాలిక్ స్క్రీనింగ్', 'ಯಕೃತ್ ಪರೀಕ್ಷೆ, ಅಮೋನಿಯಾ, ಸಕ್ಕರೆ, CT/MRI, ಚಯಾಪಚಯ ಪರೀಕ್ಷೆ'],
  ['Paediatric ICU: brain-pressure and sugar control', 'పిల్లల ICU: మెదడు ఒత్తిడి, షుగర్ నియంత్రణ', 'ಮಕ್ಕಳ ICU: ಮೆದುಳಿನ ಒತ್ತಡ, ಸಕ್ಕರೆ ನಿಯಂತ್ರಣ']);
SY('aiws', 'au', ['Alice in Wonderland syndrome', 'ఆలిస్ ఇన్ వండర్‌ల్యాండ్ సిండ్రోమ్', 'ಆಲಿಸ್ ಇನ್ ವಂಡರ್‌ಲ್ಯಾಂಡ್ ಸಿಂಡ್ರೋಮ್'],
  ['Temporo-parieto-occipital junction (perception areas)', 'టెంపోరో-పెరైటో-ఆక్సిపిటల్ జంక్షన్ (గ్రహణ ప్రాంతాలు)', 'ಟೆಂಪೋರೋ-ಪೆರೈಟೋ-ಆಕ್ಸಿಪಿಟಲ್ ಜಂಕ್ಷನ್ (ಗ್ರಹಣ ಪ್ರದೇಶ)'],
  ['Visual and body-image integration networks', 'దృశ్య & శరీర చిత్ర సమన్వయ నెట్‌వర్క్‌లు', 'ದೃಶ್ಯ ಮತ್ತು ದೇಹ ಚಿತ್ರ ಸಮನ್ವಯ ಜಾಲ'],
  ['Things or body parts look too big/small/far + time feels distorted; often with migraine or viral illness in children', 'వస్తువులు/శరీర భాగాలు చాలా పెద్దగా/చిన్నగా/దూరంగా కనిపించడం + సమయం వింతగా అనిపించడం; తరచు మైగ్రేన్ లేదా పిల్లల్లో వైరల్', 'ವಸ್ತು/ದೇಹದ ಭಾಗ ತುಂಬಾ ದೊಡ್ಡ/ಸಣ್ಣ/ದೂರವಾಗಿ ಕಾಣುವುದು + ಸಮಯ ವಿಚಿತ್ರ; ಹಲವು ಬಾರಿ ಮೈಗ್ರೇನ್ ಅಥವಾ ಮಕ್ಕಳಲ್ಲಿ ವೈರಲ್'],
  ['New symptoms with weakness, seizures or confusion — urgent review', 'బలహీనత, మూర్ఛ, గందరగోళంతో కొత్త లక్షణాలు — త్వరగా చూపించాలి', 'ದೌರ್ಬಲ್ಯ, ಸೆಳೆತ, ಗೊಂದಲದೊಂದಿಗೆ ಹೊಸ ಲಕ್ಷಣ — ಬೇಗ ಪರೀಕ್ಷೆ'],
  ['Clinical history; EEG/MRI if atypical; viral tests (e.g. EBV) in children', 'క్లినికల్ చరిత్ర; అసాధారణమైతే EEG/MRI; పిల్లల్లో వైరల్ పరీక్షలు (ఉదా. EBV)', 'ಕ್ಲಿನಿಕಲ್ ಇತಿಹಾಸ; ಅಸಾಮಾನ್ಯವಾದರೆ EEG/MRI; ಮಕ್ಕಳಲ್ಲಿ ವೈರಲ್ ಪರೀಕ್ಷೆ (ಉದಾ. EBV)'],
  ['Reassurance, treat migraine or infection, symptoms usually pass', 'భరోసా, మైగ్రేన్/ఇన్ఫెక్షన్‌కు చికిత్స, లక్షణాలు సాధారణంగా తగ్గిపోతాయి', 'ಭರವಸೆ, ಮೈಗ್ರೇನ್/ಸೋಂಕಿಗೆ ಚಿಕಿತ್ಸೆ, ಲಕ್ಷಣ ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ']);
