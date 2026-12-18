/* Neurolen content: translations, trackers, scales, reference */
var I18N = {
  te: { Home: 'హోమ్', Track: 'ట్రాకర్లు', Gym: 'జిమ్', Pills: 'మందులు', More: 'మరిన్ని', Emergency: 'అత్యవసరం', 'Seizure timer': 'మూర్ఛ టైమర్', 'Medical ID': 'మెడికల్ ఐడి', 'Red flags': 'ప్రమాద సంకేతాలు', 'Daily brain health': 'రోజువారీ మెదడు ఆరోగ్యం', 'My trackers': 'నా ట్రాకర్లు', Scales: 'స్కేల్స్', 'Doctor report': 'డాక్టర్ రిపోర్ట్', Learn: 'నేర్చుకోండి', Settings: 'సెట్టింగ్స్', 'Ask Neuro-Assistant': 'న్యూరో అసిస్టెంట్‌ను అడగండి', Save: 'సేవ్', Back: 'వెనక్కి', Today: 'ఈరోజు', Water: 'నీరు', Sleep: 'నిద్ర', Meds: 'మందులు', Mood: 'మూడ్', Add: 'జోడించు', Insights: 'విశ్లేషణ', 'Drag to rotate 360°': 'తిప్పడానికి లాగండి 360°', 'Your brain, illuminated': 'మీ మెదడు, వెలుగులో', 'Stroke check': 'స్ట్రోక్ చెక్', 'Quick log': 'త్వరిత నమోదు', 'Brain atlas': 'మెదడు అట్లాస్', 'Drug guide': 'మందుల గైడ్', 'Calm tools': 'ప్రశాంత సాధనాలు', 'Caregiver notes': 'సంరక్షకుల నోట్స్', 'Migraine mode': 'మైగ్రేన్ మోడ్', History: 'చరిత్ర', 'New entry': 'కొత్త నమోదు' },
  kn: { Home: 'ಮುಖಪುಟ', Track: 'ಟ್ರ್ಯಾಕರ್', Gym: 'ಜಿಮ್', Pills: 'ಔಷಧಿ', More: 'ಇನ್ನಷ್ಟು', Emergency: 'ತುರ್ತು', 'Seizure timer': 'ಸೆಳೆತ ಟೈಮರ್', 'Medical ID': 'ವೈದ್ಯಕೀಯ ಐಡಿ', 'Red flags': 'ಅಪಾಯದ ಸೂಚನೆಗಳು', 'Daily brain health': 'ದೈನಂದಿನ ಮೆದುಳಿನ ಆರೋಗ್ಯ', 'My trackers': 'ನನ್ನ ಟ್ರ್ಯಾಕರ್‌ಗಳು', Scales: 'ಸ್ಕೇಲ್‌ಗಳು', 'Doctor report': 'ವೈದ್ಯರ ವರದಿ', Learn: 'ಕಲಿಯಿರಿ', Settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'Ask Neuro-Assistant': 'ನ್ಯೂರೋ ಸಹಾಯಕನನ್ನು ಕೇಳಿ', Save: 'ಉಳಿಸಿ', Back: 'ಹಿಂದೆ', Today: 'ಇಂದು', Water: 'ನೀರು', Sleep: 'ನಿದ್ರೆ', Meds: 'ಔಷಧಿ', Mood: 'ಮನಸ್ಥಿತಿ', Add: 'ಸೇರಿಸಿ', Insights: 'ವಿಶ್ಲೇಷಣೆ', 'Drag to rotate 360°': 'ತಿರುಗಿಸಲು ಎಳೆಯಿರಿ 360°', 'Your brain, illuminated': 'ನಿಮ್ಮ ಮೆದುಳು, ಬೆಳಕಿನಲ್ಲಿ', 'Stroke check': 'ಸ್ಟ್ರೋಕ್ ಪರೀಕ್ಷೆ', 'Quick log': 'ತ್ವರಿತ ದಾಖಲೆ', 'Brain atlas': 'ಮೆದುಳಿನ ಅಟ್ಲಾಸ್', 'Drug guide': 'ಔಷಧಿ ಮಾರ್ಗದರ್ಶಿ', 'Calm tools': 'ಶಾಂತ ಸಾಧನಗಳು', 'Caregiver notes': 'ಆರೈಕೆದಾರರ ಟಿಪ್ಪಣಿ', 'Migraine mode': 'ಮೈಗ್ರೇನ್ ಮೋಡ್', History: 'ಇತಿಹಾಸ', 'New entry': 'ಹೊಸ ದಾಖಲೆ' }
};

var S10 = function (k, l) { return { k: k, l: l, t: 'range', min: 0, max: 10 }; };
var YN = function (k, l) { return { k: k, l: l, t: 'bool' }; };
var CONDITIONS = [
  { id: 'migraine', name: 'Headache & Migraine', c: ['#22D3EE', '#6366F1'], about: 'Log each headache: pain, side, aura and triggers. Neurolen warns about medication-overuse headache when painkillers are used on many days.',
    f: [S10('pain', 'Pain level'), { k: 'side', l: 'Where', t: 'select', o: ['Left', 'Right', 'Both sides', 'Behind eyes', 'Back of head', 'Whole head'] }, YN('aura', 'Aura (zig-zag lights, blind spot, tingling)'), { k: 'trig', l: 'Triggers', t: 'multi', o: ['Stress', 'Poor sleep', 'Skipped meal', 'Bright light', 'Screen time', 'Periods', 'Weather', 'Dehydration', 'Strong smell', 'Caffeine'] }, YN('pk', 'Took a painkiller / triptan'), { k: 'hrs', l: 'Duration (hours)', t: 'number' }] },
  { id: 'epilepsy', name: 'Epilepsy & Seizures', c: ['#F59E0B', '#EF4444'], about: 'Record aura, the seizure and the recovery (post-ictal) period. Use the live timer in Emergency during a seizure.',
    f: [{ k: 'type', l: 'Seizure type', t: 'select', o: ['Focal aware', 'Focal with impaired awareness', 'Generalised tonic-clonic', 'Absence', 'Myoclonic', 'Not sure'] }, { k: 'sec', l: 'Duration (seconds)', t: 'number' }, { k: 'aura', l: 'Aura / warning felt', t: 'text' }, { k: 'post', l: 'Confusion after (minutes)', t: 'number' }, YN('rescue', 'Rescue medicine given'), { k: 'trig', l: 'Possible triggers', t: 'multi', o: ['Missed dose', 'Poor sleep', 'Stress', 'Alcohol', 'Fever', 'Flashing lights'] }] },
  { id: 'stroke', name: 'Stroke & Vascular Recovery', c: ['#FB7185', '#BE123C'], about: 'Track daily rehab milestones, blood pressure and exercise. Clot-dissolving treatment works best very early, often within 4.5 hours of onset, so any new stroke sign means calling 108 at once.',
    f: [{ k: 'ms', l: 'Milestones today', t: 'multi', o: ['Sat without support', 'Stood with support', 'Walked 10 steps', 'Walked with stick', 'Used spoon', 'Wrote name', 'Spoke a full sentence'] }, { k: 'bp', l: 'Blood pressure (e.g. 130/80)', t: 'text' }, { k: 'ex', l: 'Exercise / physio minutes', t: 'number' }, S10('mood', 'Mood')] },
  { id: 'parkinson', name: "Parkinson's & Movement", c: ['#A78BFA', '#7C3AED'], about: 'ON/OFF diary, tremor, freezing and falls. Use the spiral and finger-tap tests to watch change over weeks.', tools: ['spiral', 'tap'],
    f: [{ k: 'state', l: 'Medicine state now', t: 'select', o: ['ON (moving well)', 'OFF (slow / stiff)', 'ON with dyskinesia'] }, S10('tremor', 'Tremor'), { k: 'freeze', l: 'Freezing episodes', t: 'number' }, { k: 'falls', l: 'Falls', t: 'number' }] },
  { id: 'memory', name: 'Memory & Dementia', c: ['#34D399', '#0EA5E9'], tools: ['orient'], about: 'Daily memory rating with orientation, sundowning and wandering safety notes for caregivers.',
    f: [YN('orient', 'Knew day, date and place'), S10('mem', 'Memory today'), YN('sundown', 'Evening confusion (sundowning)'), YN('wander', 'Wandering attempt'), { k: 'note', l: 'Notes / reminiscence', t: 'text' }] },
  { id: 'neuropathy', name: 'Neuromuscular & Neuropathy', c: ['#2DD4BF', '#4F46E5'], about: 'Map numbness, tingling and burning. Includes a diabetic foot check and myasthenia ptosis/fatigue log.',
    f: [{ k: 'area', l: 'Body areas', t: 'multi', o: ['Feet', 'Hands', 'Legs', 'Arms', 'Face'] }, S10('numb', 'Numbness'), S10('ting', 'Tingling'), S10('burn', 'Burning'), YN('foot', 'Diabetic foot check done (cuts, blisters)'), YN('ptosis', 'Drooping eyelid (myasthenia)'), S10('fat', 'Muscle fatigue')] },
  { id: 'ms', name: 'Multiple Sclerosis & Autoimmune', c: ['#F472B6', '#8B5CF6'], about: 'Separate true relapses (new symptoms over 24 hours) from heat flares (Uhthoff) that settle on cooling.',
    f: [S10('fat', 'Fatigue'), YN('newsym', 'New symptom lasting over 24 hours'), YN('heat', 'Worse with heat / hot bath'), YN('vision', 'Vision problem'), YN('dmt', 'Disease-modifying treatment taken on schedule')] },
  { id: 'sleep', name: 'Sleep Neurology', c: ['#818CF8', '#312E81'], tools: ['circadian'], about: 'Bedtime, wake time and night events give sleep efficiency. Snoring with daytime sleepiness can mean sleep apnea.',
    f: [{ k: 'bed', l: 'Bedtime', t: 'time' }, { k: 'wake', l: 'Wake time', t: 'time' }, { k: 'lat', l: 'Minutes to fall asleep', t: 'number' }, { k: 'awk', l: 'Times woke up', t: 'number' }, YN('snore', 'Snoring / gasping'), YN('rls', 'Restless legs urge'), S10('q', 'Sleep quality')] },
  { id: 'vertigo', name: 'Vestibular & Vertigo', c: ['#38BDF8', '#0369A1'], about: 'Time attacks and note triggers. Guided Epley, Semont and Brandt-Daroff steps are included for BPPV diagnosed by a doctor.', tools: ['epley'],
    f: [{ k: 'min', l: 'Attack length (minutes)', t: 'number' }, { k: 'kind', l: 'Feeling', t: 'select', o: ['Spinning', 'Lightheaded', 'Unsteady'] }, YN('head', 'Started with head movement'), YN('naus', 'Nausea / vomiting'), YN('hear', 'Hearing loss or ringing')] },
  { id: 'eyes', name: 'Neuro-Ophthalmology', c: ['#22D3EE', '#0F766E'], about: 'Log vision changes. Sudden vision loss or new double vision needs urgent care.',
    f: [{ k: 'side', l: 'Eye', t: 'select', o: ['Left', 'Right', 'Both'] }, YN('blur', 'Blurred vision'), YN('dbl', 'Double vision'), YN('pain', 'Pain on moving the eye'), YN('loss', 'Sudden vision loss')] },
  { id: 'spine', name: 'Spine & Neuro-Pain', c: ['#FBBF24', '#B45309'], about: 'Track neck and back pain and where it travels. New bladder or bowel trouble with back pain is an emergency.',
    f: [{ k: 'reg', l: 'Region', t: 'select', o: ['Neck (cervical)', 'Mid back (thoracic)', 'Low back (lumbar)'] }, S10('pain', 'Pain'), { k: 'rad', l: 'Pain travels to', t: 'select', o: ['Nowhere', 'Arm', 'Leg (sciatica)', 'Both legs'] }, YN('numb', 'Numbness / weakness'), YN('bb', 'New bladder or bowel change')] },
  { id: 'concussion', name: 'Concussion & TBI', c: ['#FB923C', '#9A3412'], about: 'Staged Return-to-Learn and Return-to-Work/Play. Move up one stage only when symptoms stay settled.',
    f: [{ k: 'stage', l: 'Current stage', t: 'select', o: ['1 · Relative rest', '2 · Light activity', '3 · Light exercise / short study', '4 · Non-contact training / part-time', '5 · Full practice / full day', '6 · Full return'] }, S10('sym', 'Symptom severity'), YN('ha', 'Headache'), { k: 'scr', l: 'Screen time tolerated (minutes)', t: 'number' }] },
  { id: 'peds', name: 'Pediatric Neurology', c: ['#4ADE80', '#15803D'], tools: ['hc'], about: 'Head circumference, fever and febrile seizure plan, milestones and focus tracking for children.',
    f: [{ k: 'age', l: 'Age (months)', t: 'number' }, { k: 'hc', l: 'Head circumference (cm)', t: 'number' }, { k: 'temp', l: 'Temperature (°C)', t: 'number' }, YN('fs', 'Seizure with fever'), S10('focus', 'Focus / attention'), { k: 'ms', l: 'New milestone', t: 'text' }] },
  { id: 'infection', name: 'Neuro-Infections & Critical', c: ['#F87171', '#7F1D1D'], about: 'Symptom check for meningitis, encephalitis and raised brain pressure. Any yes with fever means go to hospital now.',
    f: [YN('fever', 'Fever'), YN('ha', 'Severe headache'), YN('neck', 'Stiff neck'), YN('conf', 'Confusion / drowsy'), YN('rash', 'Rash that does not fade when pressed')] },
  { id: 'fnd', name: 'FND & Neuro-Psychiatry', c: ['#C084FC', '#6B21A8'], about: 'Brain fog, mood and anxiety log with grounding tools. Functional symptoms are real and treatable.', tools: ['ground'],
    f: [S10('fog', 'Brain fog'), S10('mood', 'Mood'), S10('anx', 'Anxiety'), { k: 'sym', l: 'Functional symptoms today', t: 'text' }, YN('gr', 'Used a grounding tool')] }
];

var SCALES = [
  { id: 'phq9', name: 'PHQ-9 · Mood', about: 'Over the last 2 weeks, how often have you been bothered by:', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
    q: ['Little interest or pleasure in doing things', 'Feeling down, depressed or hopeless', 'Trouble falling or staying asleep, or sleeping too much', 'Feeling tired or having little energy', 'Poor appetite or overeating', 'Feeling bad about yourself, or that you are a failure or have let yourself or your family down', 'Trouble concentrating on things', 'Moving or speaking slowly, or being fidgety or restless', 'Thoughts that you would be better off dead or of hurting yourself'],
    bands: [[4, 'Minimal'], [9, 'Mild'], [14, 'Moderate'], [19, 'Moderately severe'], [27, 'Severe']] },
  { id: 'gad7', name: 'GAD-7 · Anxiety', about: 'Over the last 2 weeks, how often have you been bothered by:', opts: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
    q: ['Feeling nervous, anxious or on edge', 'Not being able to stop or control worrying', 'Worrying too much about different things', 'Trouble relaxing', 'Being so restless that it is hard to sit still', 'Becoming easily annoyed or irritable', 'Feeling afraid as if something awful might happen'],
    bands: [[4, 'Minimal'], [9, 'Mild'], [14, 'Moderate'], [21, 'Severe']] },
  { id: 'gcs', name: 'Glasgow Coma Scale', about: 'Choose the best response in each part.', items: [
    { l: 'Eye opening', o: [[4, 'Spontaneous'], [3, 'To voice'], [2, 'To pain'], [1, 'None']] },
    { l: 'Verbal', o: [[5, 'Oriented'], [4, 'Confused'], [3, 'Inappropriate words'], [2, 'Sounds only'], [1, 'None']] },
    { l: 'Motor', o: [[6, 'Obeys commands'], [5, 'Localises pain'], [4, 'Withdraws from pain'], [3, 'Abnormal flexion'], [2, 'Extension'], [1, 'None']] }],
    bands: [[8, 'Severe (≤8)'], [12, 'Moderate (9–12)'], [15, 'Mild (13–15)']] },
  { id: 'abcd2', name: 'ABCD² · TIA stroke risk', about: 'For a mini-stroke (TIA) that has already resolved.', items: [
    { l: 'Age 60 or over', o: [[0, 'No'], [1, 'Yes']] },
    { l: 'Blood pressure ≥140/90 at first check', o: [[0, 'No'], [1, 'Yes']] },
    { l: 'Clinical features', o: [[0, 'Other'], [1, 'Speech trouble without weakness'], [2, 'One-sided weakness']] },
    { l: 'Duration of symptoms', o: [[0, 'Under 10 minutes'], [1, '10–59 minutes'], [2, '60 minutes or more']] },
    { l: 'Diabetes', o: [[0, 'No'], [1, 'Yes']] }],
    bands: [[3, 'Low risk'], [5, 'Moderate risk'], [7, 'High risk']] },
  { id: 'stopbang', name: 'STOP-BANG · Sleep apnea', about: 'Answer yes or no.', items: ['Snore loudly', 'Often tired or sleepy in the day', 'Someone observed you stop breathing in sleep', 'High blood pressure (or treated)', 'BMI over 35', 'Age over 50', 'Neck size over 40 cm', 'Male'].map(function (x) { return { l: x, o: [[0, 'No'], [1, 'Yes']] }; }),
    bands: [[2, 'Low risk'], [4, 'Intermediate risk'], [8, 'High risk']] },
  { id: 'mrs', name: 'Modified Rankin Scale', about: 'Pick the one that fits best after stroke.', items: [{ l: 'Level of disability', o: [[0, 'No symptoms'], [1, 'Symptoms but no significant disability'], [2, 'Slight disability, looks after own affairs'], [3, 'Moderate disability, walks without help'], [4, 'Moderately severe, needs help walking and with body needs'], [5, 'Severe, bedridden, needs constant care'], [6, 'Dead']] }],
    bands: [[0, 'No symptoms'], [2, 'Independent'], [3, 'Needs some help'], [5, 'Dependent'], [6, '—']] },
  { id: 'barthel', name: 'Barthel Index · Daily living', about: 'What the person actually does now.', items: [
    { l: 'Feeding', o: [[0, 'Unable'], [5, 'Needs help'], [10, 'Independent']] }, { l: 'Bathing', o: [[0, 'Dependent'], [5, 'Independent']] },
    { l: 'Grooming', o: [[0, 'Needs help'], [5, 'Independent']] }, { l: 'Dressing', o: [[0, 'Dependent'], [5, 'Needs help'], [10, 'Independent']] },
    { l: 'Bowels', o: [[0, 'Incontinent'], [5, 'Occasional accident'], [10, 'Continent']] }, { l: 'Bladder', o: [[0, 'Incontinent / catheter'], [5, 'Occasional accident'], [10, 'Continent']] },
    { l: 'Toilet use', o: [[0, 'Dependent'], [5, 'Needs some help'], [10, 'Independent']] }, { l: 'Transfers (bed to chair)', o: [[0, 'Unable'], [5, 'Major help'], [10, 'Minor help'], [15, 'Independent']] },
    { l: 'Mobility', o: [[0, 'Immobile'], [5, 'Wheelchair independent'], [10, 'Walks with help'], [15, 'Independent']] }, { l: 'Stairs', o: [[0, 'Unable'], [5, 'Needs help'], [10, 'Independent']] }],
    bands: [[20, 'Total dependency'], [60, 'Severe dependency'], [90, 'Moderate dependency'], [99, 'Slight dependency'], [100, 'Independent']] }
];
var O = function () { return Array.prototype.slice.call(arguments).map(function (x, i) { return Array.isArray(x) ? x : [i, x]; }); };
SCALES.push(
  { id: 'nihss', name: 'NIHSS · Stroke severity', group: 'Stroke & critical', about: 'For trained carers and clinicians. Score what the person actually does; if an item cannot be tested, choose 0.', items: [
    { l: '1a. Level of consciousness', o: O('Alert', 'Wakes to light touch or voice', 'Responds only to repeated or painful stimulus', 'No response, or reflex movements only') },
    { l: '1b. Asks month and age', o: O('Both correct', 'One correct', 'Neither correct') },
    { l: '1c. Open-close eyes and make a fist', o: O('Does both', 'Does one', 'Does neither') },
    { l: '2. Eye movements (gaze)', o: O('Normal', 'Partial gaze palsy', 'Forced deviation to one side') },
    { l: '3. Visual fields', o: O('No loss', 'Partial loss of half field', 'Complete loss of half field', 'Blind in both eyes') },
    { l: '4. Facial palsy', o: O('Normal', 'Minor (flat smile line)', 'Partial (lower face)', 'Complete (upper and lower face)') },
    { l: '5a. Left arm held up 10 s', o: O('No drift', 'Drifts but does not hit bed', 'Some effort against gravity', 'No effort against gravity', 'No movement') },
    { l: '5b. Right arm held up 10 s', o: O('No drift', 'Drifts but does not hit bed', 'Some effort against gravity', 'No effort against gravity', 'No movement') },
    { l: '6a. Left leg held up 5 s', o: O('No drift', 'Drifts but does not hit bed', 'Some effort against gravity', 'No effort against gravity', 'No movement') },
    { l: '6b. Right leg held up 5 s', o: O('No drift', 'Drifts but does not hit bed', 'Some effort against gravity', 'No effort against gravity', 'No movement') },
    { l: '7. Limb ataxia (finger-nose, heel-shin)', o: O('Absent', 'Present in one limb', 'Present in two limbs') },
    { l: '8. Sensation to pinprick', o: O('Normal', 'Mild to moderate loss', 'Severe or total loss') },
    { l: '9. Language', o: O('Normal', 'Mild to moderate aphasia', 'Severe aphasia', 'Mute or no understanding') },
    { l: '10. Speech clarity (dysarthria)', o: O('Normal', 'Mild to moderate slurring', 'Severe, cannot be understood') },
    { l: '11. Neglect / inattention', o: O('None', 'Neglect in one sense', 'Profound neglect in more than one sense') }],
    bands: [[0, 'No stroke symptoms'], [4, 'Minor stroke'], [15, 'Moderate stroke'], [20, 'Moderate to severe'], [42, 'Severe stroke']] },
  { id: 'four', name: 'FOUR score · Coma', group: 'Stroke & critical', about: 'Full Outline of UnResponsiveness, 0–16. Lower means deeper unresponsiveness; 16 is fully alert.', items: [
    { l: 'Eye response', o: O([4, 'Eyelids open, tracks or blinks to command'], [3, 'Eyelids open but not tracking'], [2, 'Eyelids closed, open to loud voice'], [1, 'Eyelids closed, open to pain'], [0, 'Eyelids stay closed with pain']) },
    { l: 'Motor response', o: O([4, 'Thumbs-up, fist or peace sign'], [3, 'Localises to pain'], [2, 'Flexion to pain'], [1, 'Extension to pain'], [0, 'No response or generalised myoclonus']) },
    { l: 'Brainstem reflexes', o: O([4, 'Pupil and corneal reflexes present'], [3, 'One pupil wide and fixed'], [2, 'Pupil or corneal reflexes absent'], [1, 'Pupil and corneal reflexes absent'], [0, 'Pupil, corneal and cough reflexes absent']) },
    { l: 'Respiration', o: O([4, 'Not intubated, regular breathing'], [3, 'Not intubated, Cheyne-Stokes pattern'], [2, 'Not intubated, irregular breathing'], [1, 'Breathes above ventilator rate'], [0, 'Breathes at ventilator rate or apnoea']) }],
    bands: null, max: 16 },
  { id: 'pcss', name: 'PCSS · Concussion symptoms', group: 'Cognition, pain & mood', about: 'Rate how you feel right now, 0 = none to 6 = severe.', opts: ['0', '1', '2', '3', '4', '5', '6'],
    q: ['Headache', 'Pressure in head', 'Neck pain', 'Nausea or vomiting', 'Dizziness', 'Blurred vision', 'Balance problems', 'Sensitivity to light', 'Sensitivity to noise', 'Feeling slowed down', 'Feeling “in a fog”', 'Don’t feel right', 'Difficulty concentrating', 'Difficulty remembering', 'Fatigue or low energy', 'Confusion', 'Drowsiness', 'More emotional', 'Irritability', 'Sadness', 'Nervous or anxious', 'Trouble falling asleep'],
    bands: null, max: 132, symptoms: true },
  { id: 'trails', name: 'Trail Making A & B', group: 'Cognition, pain & mood', custom: 'trails', about: 'Tap the circles in order as fast as you can. Part A: 1-2-3… Part B: 1-A-2-B-3-C…' },
  { id: 'minicog', name: 'Mini-Cog style memory check', group: 'Cognition, pain & mood', custom: 'minicog', about: 'Remember 3 words, draw a clock, then recall the words. A quick screen, not a diagnosis.' },
  { id: 'clock', name: 'Clock-drawing canvas', group: 'Cognition, pain & mood', custom: 'clock', about: 'Draw a clock face with all numbers and set the hands to 10 past 11.' },
  { id: 'midas', name: 'MIDAS · Migraine disability', group: 'Headache', entry: [0, 270], src: 'Get the official MIDAS form from your doctor or the publisher; enter its total here.', bands: [[5, 'Grade I · little or no disability'], [10, 'Grade II · mild'], [20, 'Grade III · moderate'], [270, 'Grade IV · severe']] },
  { id: 'hit6', name: 'HIT-6 · Headache impact', group: 'Headache', entry: [36, 78], src: 'HIT-6 is a licensed questionnaire. Fill the official form and enter its total.', bands: [[49, 'Little or no impact'], [55, 'Some impact'], [59, 'Substantial impact'], [78, 'Severe impact']] },
  { id: 'ess', name: 'Epworth Sleepiness Scale', group: 'Sleep', entry: [0, 24], src: 'The Epworth scale is licensed. Fill the official form and enter its total.', bands: [[10, 'Normal daytime sleepiness'], [12, 'Mild excessive sleepiness'], [15, 'Moderate excessive sleepiness'], [24, 'Severe excessive sleepiness']] },
  { id: 'isi', name: 'Insomnia Severity Index', group: 'Sleep', entry: [0, 28], src: 'The ISI is licensed. Fill the official form and enter its total.', bands: [[7, 'No clinically significant insomnia'], [14, 'Subthreshold insomnia'], [21, 'Moderate insomnia'], [28, 'Severe insomnia']] },
  { id: 'dn4', name: 'DN4 · Neuropathic pain', group: 'Cognition, pain & mood', entry: [0, 10], src: 'DN4 is done with a clinician (includes a short exam). Enter the total.', bands: [[3, 'Neuropathic pain unlikely'], [10, 'Suggests neuropathic pain (4 or more)']] },
  { id: 'compass31', name: 'COMPASS-31 · Autonomic symptoms', group: 'Cognition, pain & mood', entry: [0, 100], src: 'COMPASS-31 is a licensed questionnaire. Enter the weighted total (0–100).', bands: null, max: 100 },
  { id: 'zarit', name: 'Zarit Caregiver Burden', group: 'Cognition, pain & mood', entry: [0, 88], src: 'The Zarit interview is licensed. Fill the official form and enter its total.', bands: [[20, 'Little or no burden'], [40, 'Mild to moderate burden'], [60, 'Moderate to severe burden'], [88, 'Severe burden']] }
);
['phq9', 'gad7'].forEach(function (id) { SCALES.find(function (s) { return s.id === id; }).group = 'Cognition, pain & mood'; });
['gcs', 'abcd2', 'mrs', 'barthel'].forEach(function (id) { SCALES.find(function (s) { return s.id === id; }).group = 'Stroke & critical'; });
SCALES.find(function (s) { return s.id === 'stopbang'; }).group = 'Sleep';

var REDFLAGS = [
  { t: 'Stroke (BE-FAST)', x: ['Sudden loss of Balance', 'Sudden Eye trouble: vision loss or double vision', 'Face drooping on one side', 'Arm or leg weakness on one side', 'Speech slurred or confused', 'Time: note the time and call 108 now'] },
  { t: 'Meningitis', x: ['Fever with severe headache', 'Stiff neck — chin cannot touch chest', 'Rash that does not fade when a glass is pressed on it', 'Confusion, drowsiness or a seizure', 'Dislike of bright light'] },
  { t: 'Head injury', x: ['Was knocked out, even briefly', 'Vomiting more than once', 'Headache getting worse', 'Very sleepy, confused or hard to wake', 'Seizure after the injury', 'Clear fluid from nose or ears', 'Takes blood thinners'] },
  { t: 'Cauda equina (spine)', x: ['Numbness between the legs or around the bottom', 'New trouble passing urine, or leaking', 'New loss of bowel control', 'Weakness or sciatica in both legs', 'New sexual numbness'] },
  { t: 'Thunderclap headache', x: ['Worst headache of life reaching full strength within a minute', 'Headache with collapse, stiff neck or vomiting'] }
];

var SEIZURE_STEPS = ['Start the timer. Stay calm and stay with them.', 'Move hard or sharp objects away. Cushion the head.', 'Loosen anything tight around the neck.', 'Do not hold them down. Put nothing in the mouth.', 'When the jerking stops, roll them onto their side (recovery position).', 'Stay until they are fully awake and talk calmly.'];
var SEIZURE_CALL = ['Seizure lasts more than 5 minutes', 'Another seizure starts before they recover', 'First ever seizure', 'Injured, in water, pregnant or diabetic', 'Breathing trouble or not waking up after'];

var BRAIN = [
  { n: 'Frontal lobe', f: 'Planning, decisions, personality, speech output (Broca area, left side), voluntary movement (motor cortex).', d: 'Weakness on the other side of the body, personality change, trouble finding words.', v: [0, 0.15] },
  { n: 'Parietal lobe', f: 'Touch and body sense, spatial awareness, reading and maths.', d: 'Numbness, neglect of one side, getting lost, trouble with dressing.', v: [1.2, 0.9] },
  { n: 'Temporal lobe', f: 'Hearing, language understanding (Wernicke area), memory with the hippocampus.', d: 'Trouble understanding speech, memory loss, focal seizures with déjà vu.', v: [1.5708, 0.1] },
  { n: 'Occipital lobe', f: 'Vision processing.', d: 'Loss of half the visual field on both eyes (hemianopia).', v: [3.1416, 0.15] },
  { n: 'Cerebellum', f: 'Balance, coordination, smooth movement.', d: 'Unsteady walk, shaky hand when reaching, slurred speech.', v: [3.1416, -0.3] },
  { n: 'Brainstem', f: 'Breathing, heart rate, swallowing, consciousness; carries all nerve tracts and cranial nerves 3–12.', d: 'Double vision, swallowing trouble, crossed weakness, reduced consciousness.', v: [1.5708, -0.5] },
  { n: 'Basal ganglia', f: 'Starting and smoothing movement, habits.', d: "Parkinson's slowness and stiffness, involuntary movements.", v: [0.7, 0.3] },
  { n: 'Thalamus', f: 'Relay station for senses to the cortex, alertness.', d: 'Sensory loss on one side, thalamic pain.', v: [0.7, 0.4] },
  { n: 'Hippocampus', f: 'Making new memories.', d: 'Cannot form new memories; early change in Alzheimer disease.', v: [1.5708, 0] },
  { n: 'Amygdala', f: 'Fear and emotional memory.', d: 'Fear and emotional changes; part of temporal lobe seizures.', v: [1.5708, 0] }
];
var CRANIAL = [['I', 'Olfactory', 'Smell'], ['II', 'Optic', 'Vision'], ['III', 'Oculomotor', 'Most eye movements, eyelid lift, pupil size'], ['IV', 'Trochlear', 'Eye moves down and in'], ['V', 'Trigeminal', 'Face feeling, chewing'], ['VI', 'Abducens', 'Eye moves outward'], ['VII', 'Facial', 'Face movement, taste front of tongue'], ['VIII', 'Vestibulocochlear', 'Hearing and balance'], ['IX', 'Glossopharyngeal', 'Swallowing, taste back of tongue'], ['X', 'Vagus', 'Voice, swallowing, heart and gut'], ['XI', 'Accessory', 'Shoulder shrug, head turn'], ['XII', 'Hypoglossal', 'Tongue movement']];
var SCANS = [['T1 MRI', 'Fluid dark, fat bright. Best for anatomy; with contrast shows active inflammation or tumour.'], ['T2 MRI', 'Fluid bright. Shows swelling and most lesions.'], ['FLAIR', 'T2 with fluid made dark, so lesions next to the ventricles stand out — key for MS plaques.'], ['DWI / ADC', 'Shows fresh stroke within minutes: bright on DWI and dark on ADC.'], ['SWI', 'Very sensitive to blood and calcium: micro-bleeds, old bleeds.'], ['MRA', 'Pictures of the arteries: narrowing, blockage, aneurysm.'], ['CT brain', 'Fast first scan in emergencies: shows bleeding well; early stroke may look normal.'], ['Carotid Doppler', 'Ultrasound of neck arteries to check narrowing that can cause stroke.']];
var EEG = [['Delta', '0.5–4 Hz', 'Deep sleep'], ['Theta', '4–8 Hz', 'Drowsy, light sleep'], ['Alpha', '8–13 Hz', 'Awake, relaxed, eyes closed'], ['Beta', '13–30 Hz', 'Alert, thinking'], ['Gamma', '30+ Hz', 'Focused processing'], ['Spike-and-wave', '3 Hz', 'Typical of absence epilepsy']];
var CSF = [['Normal', 'Clear', '0–5 cells', 'Normal', 'Normal'], ['Bacterial', 'Cloudy', 'High, neutrophils', 'High', 'Low'], ['Viral', 'Clear', 'Mild rise, lymphocytes', 'Normal / slight rise', 'Normal'], ['TB', 'Clear / cobweb', 'Lymphocytes', 'Very high', 'Low'], ['Fungal', 'Clear', 'Lymphocytes', 'High', 'Low']];

var DRUGS = [
  { n: 'Levetiracetam', u: 'Epilepsy', m: 'Binds SV2A protein to calm nerve firing', s: 'Sleepiness, irritability, mood change', w: 'Mood; dose adjusted in kidney disease' },
  { n: 'Sodium valproate', u: 'Epilepsy, migraine prevention', m: 'Raises GABA, blocks sodium channels', s: 'Weight gain, tremor, hair loss, liver injury', w: 'Liver tests, blood count; not in pregnancy unless specialist says' },
  { n: 'Carbamazepine', u: 'Focal epilepsy, trigeminal neuralgia', m: 'Sodium channel blocker', s: 'Dizziness, low sodium, serious rash', w: 'Sodium, blood count, liver; HLA-B*1502 test is advised for people of Asian ancestry' },
  { n: 'Phenytoin', u: 'Epilepsy', m: 'Sodium channel blocker', s: 'Gum overgrowth, unsteadiness, nystagmus', w: 'Blood level' },
  { n: 'Lamotrigine', u: 'Epilepsy, bipolar', m: 'Sodium channel blocker', s: 'Rash (must increase slowly), dizziness', w: 'Any rash — contact doctor at once' },
  { n: 'Topiramate', u: 'Epilepsy, migraine prevention', m: 'Several actions incl. sodium channels and GABA', s: 'Tingling, word-finding trouble, kidney stones, weight loss', w: 'Bicarbonate; drink water' },
  { n: 'Levodopa + carbidopa', u: "Parkinson's", m: 'Turned into dopamine in the brain', s: 'Nausea, dyskinesia, hallucinations', w: 'Protein-rich meals can reduce effect; wearing-off times' },
  { n: 'Pramipexole', u: "Parkinson's, restless legs", m: 'Dopamine agonist', s: 'Sudden sleepiness, impulse control problems, ankle swelling', w: 'Gambling, shopping or eating urges' },
  { n: 'Donepezil', u: 'Alzheimer dementia', m: 'Acetylcholinesterase inhibitor', s: 'Nausea, diarrhoea, slow pulse, vivid dreams', w: 'Pulse' },
  { n: 'Memantine', u: 'Moderate–severe dementia', m: 'NMDA receptor blocker', s: 'Dizziness, headache', w: 'Kidney function' },
  { n: 'Sumatriptan', u: 'Migraine attack', m: '5-HT1B/1D agonist', s: 'Tingling, chest tightness', w: 'Not with heart disease; limit to under 10 days a month' },
  { n: 'Amitriptyline', u: 'Migraine prevention, nerve pain', m: 'Tricyclic: serotonin and noradrenaline', s: 'Dry mouth, sleepiness, weight gain', w: 'ECG if heart disease' },
  { n: 'Propranolol', u: 'Migraine prevention, tremor', m: 'Beta blocker', s: 'Tiredness, slow pulse, cold hands', w: 'Avoid in asthma' },
  { n: 'Pregabalin / Gabapentin', u: 'Nerve pain, epilepsy', m: 'Binds α2δ calcium channel subunit', s: 'Dizziness, sleepiness, swelling', w: 'Kidney function' },
  { n: 'Pyridostigmine', u: 'Myasthenia gravis', m: 'Acetylcholinesterase inhibitor', s: 'Cramps, diarrhoea, sweating', w: 'Weakness that worsens — urgent review' },
  { n: 'Aspirin / Clopidogrel', u: 'Stroke prevention', m: 'Antiplatelet', s: 'Bleeding, stomach upset', w: 'Black stools, unusual bruising' }
];
var INTERACT = [
  [['valproate', 'lamotrigine'], 'Valproate raises lamotrigine levels — higher rash risk; needs slower dosing.'],
  [['carbamazepine', 'pill'], 'Carbamazepine can make birth-control pills less effective.'],
  [['sumatriptan', 'sertraline'], 'Triptan with SSRI: rare serotonin syndrome — watch for agitation, fever, shaking.'],
  [['sumatriptan', 'fluoxetine'], 'Triptan with SSRI: rare serotonin syndrome — watch for agitation, fever, shaking.'],
  [['levodopa', 'iron'], 'Iron reduces levodopa absorption — take 2 hours apart.'],
  [['donepezil', 'propranolol'], 'Both slow the heart — check pulse.'],
  [['clopidogrel', 'omeprazole'], 'Omeprazole can reduce clopidogrel effect — ask about pantoprazole.'],
  [['aspirin', 'clopidogrel'], 'Two antiplatelets together raise bleeding risk — only as prescribed.']
];

var CARDS = [
  ['Which artery stroke causes leg weakness more than arm?', 'Anterior cerebral artery'], ['Which artery stroke causes face and arm weakness with aphasia?', 'Middle cerebral artery (dominant side)'],
  ['Wallenberg syndrome is a lesion of…', 'Lateral medulla (PICA / vertebral artery)'], ['Weber syndrome: CN III palsy with…', 'Opposite-side weakness (midbrain)'],
  ['Babinski sign means…', 'Upper motor neuron lesion'], ['Absent reflexes with weakness suggest…', 'Lower motor neuron or nerve problem'],
  ['Bitemporal hemianopia lesion site?', 'Optic chiasm (often pituitary tumour)'], ['Ptosis that worsens through the day suggests…', 'Myasthenia gravis'],
  ['Which nerve: shoulder shrug?', 'Accessory nerve (XI)'], ['Which nerve: lateral eye movement?', 'Abducens (VI)'],
  ['Pill-rolling rest tremor is typical of…', "Parkinson's disease"], ['Intention tremor points to…', 'Cerebellum'],
  ['Fresh stroke best seen on which MRI?', 'DWI (bright) with low ADC'], ['MS plaques are best seen on…', 'FLAIR'],
  ['3 Hz spike-and-wave EEG is…', 'Absence epilepsy'], ['CSF with low glucose and neutrophils?', 'Bacterial meningitis'],
  ['L5 root weakness affects…', 'Big-toe lift and foot lift'], ['S1 root affects which reflex?', 'Ankle jerk'],
  ['Carpal tunnel compresses which nerve?', 'Median nerve'], ['Saddle numbness with urine retention?', 'Cauda equina syndrome — emergency']
];
var MYTHS = [['We use only 10% of our brain.', 'Myth. Scans show almost all brain areas are active over a day.'], ['Put a spoon in the mouth during a seizure.', 'Myth. Never put anything in the mouth; it can break teeth or block breathing.'], ['Stroke happens only to old people.', 'Myth. Stroke can happen at any age, including young adults.'], ['Migraine is just a bad headache.', 'Myth. Migraine is a brain condition with aura, nausea and light sensitivity.'], ['Brain cells can never change after childhood.', 'Myth. Neuroplasticity continues all life — rehab and learning build new connections.'], ['Epilepsy is contagious.', 'Myth. Epilepsy cannot spread from person to person.']];
