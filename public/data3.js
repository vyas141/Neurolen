/* Neurolen phase 3 reference data */
var DERM = [
  { k: 'C2', a: 'Back of the head', x: 0, y: 0, back: 1 },
  { k: 'C3', a: 'Neck', x: 150, y: 96 }, { k: 'C4', a: 'Top of the shoulder', x: 112, y: 110 },
  { k: 'C5', a: 'Outer upper arm (over deltoid)', x: 80, y: 165 }, { k: 'C6', a: 'Thumb and outer forearm', x: 44, y: 334 },
  { k: 'C7', a: 'Middle finger', x: 56, y: 352 }, { k: 'C8', a: 'Little finger and inner hand', x: 70, y: 344 },
  { k: 'T1', a: 'Inner forearm', x: 84, y: 250 }, { k: 'T2', a: 'Armpit and inner upper arm', x: 100, y: 150 },
  { k: 'T4', a: 'Nipple line', x: 126, y: 168 }, { k: 'T10', a: 'Belly button (umbilicus)', x: 150, y: 238 },
  { k: 'L1', a: 'Groin', x: 128, y: 300 }, { k: 'L2', a: 'Front of upper thigh', x: 122, y: 342 },
  { k: 'L3', a: 'Inner knee and lower thigh', x: 140, y: 405 }, { k: 'L4', a: 'Inner shin and inner ankle', x: 138, y: 488 },
  { k: 'L5', a: 'Top of foot and big toe', x: 122, y: 536 }, { k: 'S1', a: 'Outer foot, sole and little toe', x: 104, y: 540 },
  { k: 'S2', a: 'Back of the thigh', x: 0, y: 0, back: 1 }, { k: 'S3–S5', a: 'Saddle area around the anus', x: 0, y: 0, back: 1 }
];
var MYO = [['C5', 'Shoulder abduction, elbow flexion', 'Biceps reflex (C5–C6)'], ['C6', 'Wrist extension', 'Brachioradialis reflex (C6)'], ['C7', 'Elbow extension, finger extension', 'Triceps reflex (C7)'], ['C8', 'Finger flexion (grip)', '—'], ['T1', 'Finger spreading (small hand muscles)', '—'], ['L2', 'Hip flexion', '—'], ['L3', 'Knee extension', 'Knee jerk (L3–L4)'], ['L4', 'Ankle dorsiflexion (foot up)', 'Knee jerk (L3–L4)'], ['L5', 'Big-toe extension', '—'], ['S1', 'Ankle plantarflexion (stand on toes)', 'Ankle jerk (S1)']];
var NERVES = [
  ['Median nerve (carpal tunnel)', 'Tingling in thumb, index and middle finger, worse at night; weak thumb, thenar wasting.'],
  ['Ulnar nerve (elbow)', 'Numb little and ring finger; weak grip and finger spreading; claw hand.'],
  ['Radial nerve (spiral groove)', 'Wrist drop — cannot lift wrist; "Saturday night palsy" after sleeping on the arm.'],
  ['Axillary nerve', 'Weak shoulder abduction (deltoid), numb patch on outer shoulder; after shoulder dislocation.'],
  ['Long thoracic nerve', 'Winged scapula when pushing against a wall.'],
  ['Femoral nerve', 'Weak knee extension, reduced knee jerk, numb front of thigh.'],
  ['Lateral femoral cutaneous', 'Meralgia paresthetica: burning outer thigh, no weakness; tight belts, weight gain.'],
  ['Sciatic nerve', 'Weakness below the knee and pain down the back of the leg.'],
  ['Common peroneal (fibular head)', 'Foot drop, numb top of foot; habitual leg crossing, squatting, plaster casts.'],
  ['Brachial plexus — upper (Erb, C5–C6)', '"Waiter\'s tip" arm: shoulder and elbow weakness; birth injury or fall on shoulder.'],
  ['Brachial plexus — lower (Klumpke, C8–T1)', 'Claw hand, small hand muscle weakness, sometimes Horner syndrome.']
];
var NT = [['Glutamate', 'Main excitatory messenger of the brain; learning and memory.', '#22D3EE'], ['GABA', 'Main inhibitory messenger; calms firing. Many seizure drugs boost it.', '#A78BFA'], ['Dopamine', 'Movement (substantia nigra) and reward; low in Parkinson\'s.', '#F472B6'], ['Acetylcholine', 'Muscle contraction at the neuromuscular junction; memory. Low in Alzheimer, blocked in myasthenia.', '#4ADE80'], ['Serotonin', 'Mood, sleep, pain and migraine pathways.', '#FBBF24'], ['Noradrenaline', 'Alertness and the fight-or-flight response.', '#FB7185'], ['Glycine', 'Inhibitory messenger in the spinal cord and brainstem.', '#93C5FD']];
var ANS = [['Pupils', 'Dilate', 'Constrict'], ['Heart rate', 'Faster', 'Slower'], ['Airways', 'Open up', 'Narrow'], ['Gut movement', 'Slows', 'Speeds up'], ['Bladder', 'Holds urine', 'Empties'], ['Sweat', 'More sweating', '—'], ['Saliva', 'Thick, less', 'Watery, more'], ['Main messenger', 'Noradrenaline (and adrenaline)', 'Acetylcholine']];
var TRACTS = [['Corticospinal tract', 'Voluntary movement', 'Crosses at the lower medulla (pyramidal decussation)'], ['Dorsal columns', 'Vibration, joint position, fine touch', 'Crosses in the medulla'], ['Spinothalamic tract', 'Pain and temperature', 'Crosses within 1–2 segments in the spinal cord'], ['Spinocerebellar tracts', 'Unconscious position sense to the cerebellum', 'Mostly stays on the same side']];
var CORD = [['Brown-Séquard (hemicord)', 'Same-side weakness and position loss; opposite-side pain and temperature loss'], ['Anterior cord', 'Weakness and pain/temperature loss below the level; vibration spared'], ['Central cord', 'Arms weaker than legs; "cape" pain/temperature loss over shoulders'], ['Subacute combined degeneration', 'B12 deficiency: dorsal columns + corticospinal tracts — unsteady, numb, stiff legs'], ['Tabes dorsalis', 'Syphilis: dorsal columns — unsteady in the dark, shooting pains']];
var BSTEM = [
  ['Weber syndrome', 'Ventral midbrain', 'Same-side CN III palsy + opposite-side weakness'],
  ['Benedikt syndrome', 'Midbrain tegmentum', 'Same-side CN III palsy + opposite-side tremor and ataxia'],
  ['Parinaud syndrome', 'Dorsal midbrain', 'Cannot look up, convergence-retraction nystagmus, light-near dissociation'],
  ['Millard-Gubler syndrome', 'Ventral pons', 'Same-side CN VI and VII palsy + opposite-side weakness'],
  ['Foville syndrome', 'Dorsal pons', 'Same-side gaze palsy and facial palsy + opposite-side weakness'],
  ['Locked-in syndrome', 'Both sides of ventral pons (basilar artery)', 'Paralysed and mute but awake; vertical eye movements kept'],
  ['Internuclear ophthalmoplegia', 'MLF in pons/midbrain', 'Eye fails to adduct on side gaze; other eye shows nystagmus; MS in young people'],
  ['One-and-a-half syndrome', 'PPRF or CN VI nucleus + MLF', 'No horizontal movement in one eye; only abduction in the other'],
  ['Lateral medullary (Wallenberg)', 'Lateral medulla — PICA / vertebral artery', 'Same-side face pain loss, Horner, ataxia, hoarseness; opposite-side body pain loss; vertigo'],
  ['Medial medullary (Dejerine)', 'Medial medulla', 'Same-side tongue weakness + opposite-side weakness and position-sense loss']
];
var VFIELDS = [
  { n: 'Normal fields', l: 'Full field in both eyes.', m: function () { return 0; } },
  { n: 'Left optic nerve lesion', l: 'Optic nerve (e.g. optic neuritis, ischaemic optic neuropathy): one eye blind or dim.', m: function (e) { return e === 'L' ? 1 : 0; } },
  { n: 'Central scotoma, right eye', l: 'Optic neuritis or macular disease: central blur with side vision kept.', m: function (e, x, y) { return e === 'R' && x * x + y * y < 0.12 ? 1 : 0; } },
  { n: 'Bitemporal hemianopia', l: 'Optic chiasm — often a pituitary tumour pressing from below. Outer halves lost in both eyes.', m: function (e, x) { return (e === 'L' && x < 0) || (e === 'R' && x > 0) ? 1 : 0; } },
  { n: 'Right homonymous hemianopia', l: 'Left optic tract, radiation or occipital lobe. Right half lost in both eyes.', m: function (e, x) { return x > 0 ? 1 : 0; } },
  { n: 'Left homonymous hemianopia', l: 'Right optic tract, radiation or occipital lobe. Left half lost in both eyes.', m: function (e, x) { return x < 0 ? 1 : 0; } },
  { n: 'Right superior quadrantanopia', l: '"Pie in the sky": left temporal lobe (Meyer loop).', m: function (e, x, y) { return x > 0 && y < 0 ? 1 : 0; } },
  { n: 'Right inferior quadrantanopia', l: '"Pie on the floor": left parietal lobe.', m: function (e, x, y) { return x > 0 && y > 0 ? 1 : 0; } },
  { n: 'Right hemianopia with macular sparing', l: 'Left occipital lobe (posterior cerebral artery stroke); centre kept by dual blood supply.', m: function (e, x, y) { return x > 0 && x * x + y * y > 0.05 ? 1 : 0; } },
  { n: 'Tunnel vision', l: 'Advanced glaucoma or long-standing raised brain pressure (papilloedema).', m: function (e, x, y) { return x * x + y * y > 0.25 ? 1 : 0; } }
];
var PUPILS = [
  { n: 'Normal', d: 'Both pupils constrict equally to light in either eye (direct and consensual).' },
  { n: 'Left RAPD (Marcus Gunn)', d: 'Left optic nerve damage: swinging the light from right to left makes both pupils dilate.' },
  { n: 'Right CN III palsy', d: 'Right pupil large and fixed, eyelid droops, eye down and out. A new painful one can mean an aneurysm — emergency.' },
  { n: 'Left Horner syndrome', d: 'Small left pupil, mild droop, less sweating. Pupils still react. Causes include carotid dissection and lung apex tumour.' },
  { n: 'Argyll Robertson pupils', d: 'Small, irregular pupils that react to near focus but not to light (neurosyphilis, diabetes).' }
];
var LOCS = [
  { n: 'Cerebral cortex', w: { hemi: 1, aphasia: 3, field: 3, umn: 1, babinski: 1, seizure: 2 }, d: 'Weakness plus cortical signs such as speech, neglect or field loss point to the cortex (often MCA territory).' },
  { n: 'Deep white matter / internal capsule', w: { hemi: 2, lacunar: 4, umn: 1, babinski: 1 }, d: 'Face, arm and leg equally affected without cortical signs suggests a small deep (lacunar) lesion.' },
  { n: 'Brainstem', w: { crossed: 4, bulbar: 3, umn: 1, babinski: 1 }, d: 'Cranial nerve signs on one side with body signs on the other, or double vision, vertigo and swallowing trouble.' },
  { n: 'Cerebellum', w: { ataxia: 4, bulbar: 1 }, d: 'Unsteady walk, clumsy reaching and slurred speech without weakness.' },
  { n: 'Spinal cord', w: { level: 4, bladder: 2, paraparesis: 2, umn: 2, babinski: 2 }, d: 'A sensory level on the trunk, both legs weak and bladder trouble point to the cord — urgent MRI.' },
  { n: 'Nerve root (radiculopathy)', w: { radicular: 4, lmn: 1 }, d: 'Pain shooting along one strip of a limb with a matching reflex loss.' },
  { n: 'Single peripheral nerve', w: { mono: 4, lmn: 1 }, d: 'Weakness and numbness in one nerve\'s area — wrist drop, foot drop, carpal tunnel.' },
  { n: 'Polyneuropathy', w: { glove: 4, lmn: 2 }, d: 'Glove-and-stocking numbness starting in the feet with absent ankle jerks.' },
  { n: 'Neuromuscular junction', w: { fatigue: 5, bulbar: 1 }, d: 'Weakness that worsens with use and through the day, with droopy lids or double vision (myasthenia).' },
  { n: 'Muscle (myopathy)', w: { proximal: 4 }, d: 'Weak hips and shoulders with normal sensation.' },
  { n: 'Anterior horn cell / motor neuron', w: { fasc: 4, umn: 1, lmn: 1 }, d: 'Wasting and twitching with brisk reflexes and no sensory loss (motor neuron disease).' }
];
var FINDS = [['hemi', 'Weakness of face, arm and leg on one side'], ['aphasia', 'Language problem (aphasia)'], ['field', 'Visual field loss or neglect of one side'], ['lacunar', 'Pure motor or pure sensory loss, face-arm-leg equal, no cortical signs'], ['crossed', 'Crossed signs: face on one side, body on the other'], ['bulbar', 'Double vision, vertigo, swallowing or speech trouble'], ['ataxia', 'Clumsiness or unsteadiness without weakness'], ['seizure', 'Seizures'], ['level', 'Sensory level on the trunk'], ['bladder', 'New bladder problems'], ['paraparesis', 'Both legs weak'], ['radicular', 'Pain shooting down one strip of a limb'], ['mono', 'Weakness/numbness in one nerve area (wrist or foot drop)'], ['glove', 'Glove-and-stocking numbness'], ['fatigue', 'Weakness worse with use or in the evening'], ['proximal', 'Weak hips/shoulders, sensation normal'], ['fasc', 'Muscle wasting and twitching'], ['umn', 'Brisk reflexes / stiffness'], ['lmn', 'Reduced or absent reflexes'], ['babinski', 'Babinski sign (big toe goes up)']];
var CASES = [
  ['A 65-year-old man suddenly cannot speak fluently but understands; right face and arm are weak.', ['Left frontal lobe (MCA, Broca area)', 'Right frontal lobe', 'Left occipital lobe', 'Cerebellum'], 0],
  ['A 30-year-old woman has painful blurred vision in the left eye over 3 days, worse on eye movement.', ['Left optic nerve (optic neuritis)', 'Optic chiasm', 'Right occipital lobe', 'Left CN III'], 0],
  ['A 55-year-old has vertigo, hoarse voice, left face numb to pain, right body numb to pain and a left droopy small pupil.', ['Left lateral medulla (Wallenberg)', 'Right internal capsule', 'Left midbrain', 'Cervical cord'], 0],
  ['A 40-year-old with back pain now has numbness around the anus and cannot pass urine.', ['Cauda equina', 'Left frontal lobe', 'Ulnar nerve', 'Cerebellum'], 0],
  ['A 25-year-old woman sees double looking left: the right eye does not move inward and the left eye jerks.', ['Right MLF (internuclear ophthalmoplegia)', 'Left CN VI', 'Right CN III', 'Optic chiasm'], 0],
  ['A 70-year-old with diabetes has numb feet then fingertips and absent ankle jerks.', ['Length-dependent polyneuropathy', 'Spinal cord', 'Left parietal lobe', 'Neuromuscular junction'], 0],
  ['A man wakes with a wrist drop after sleeping with his arm over a chair.', ['Radial nerve at the spiral groove', 'Median nerve', 'C8 root', 'Motor cortex'], 0],
  ['A 35-year-old has drooping eyelids and double vision that worsen in the evening and improve with rest.', ['Neuromuscular junction (myasthenia gravis)', 'Midbrain', 'Optic nerve', 'Muscle'], 0],
  ['A 60-year-old cannot see the right half of the world but central vision is kept; no weakness.', ['Left occipital lobe (PCA)', 'Optic chiasm', 'Right temporal lobe', 'Left optic nerve'], 0],
  ['Right leg weak with loss of joint sense; left leg has lost pain and temperature below the belly button.', ['Right hemicord at T10 (Brown-Séquard)', 'Left hemicord', 'Cauda equina', 'Left internal capsule'], 0],
  ['Left eye is down and out with a big pupil and droopy lid; the right arm and leg are weak.', ['Left midbrain (Weber)', 'Right midbrain', 'Left pons', 'Left medulla'], 0],
  ['Sudden equal weakness of right face, arm and leg; no speech, vision or sensory problems.', ['Left internal capsule (lacunar)', 'Left frontal cortex', 'Right cerebellum', 'C5 root'], 0],
  ['A man who often sits cross-legged develops foot drop and numbness on top of the foot; ankle jerk normal.', ['Common peroneal nerve at the fibular head', 'S1 root', 'Sciatic nerve', 'Spinal cord'], 0],
  ['Painful shooting pain down the back of the leg to the little toe with lost ankle jerk.', ['S1 nerve root', 'L4 root', 'Femoral nerve', 'Cauda equina'], 0],
  ['Unsteady walk, clumsy right hand on reaching, slurred speech, strength normal.', ['Right cerebellar hemisphere', 'Left cerebellum', 'Left motor cortex', 'Peripheral nerve'], 0]
];
var NUTR = [['greens', 'Leafy greens (palak, methi)', 1], ['veg', 'Other vegetables', 1], ['fruit', 'Berries / fruit', 1], ['nuts', 'Nuts or seeds', 1], ['fish', 'Fish / omega-3 (or flax, walnut)', 1], ['grain', 'Whole grains (millets, brown rice)', 1], ['dal', 'Dal / beans / pulses', 1], ['oil', 'Olive, groundnut or mustard oil instead of ghee/vanaspati', 1], ['sugar', 'Sweets / sugary drinks', -1], ['fried', 'Fried or fast food', -1], ['caff', 'Coffee / tea cups', 0]];
var PEARLS = [
['Most common cause of non-traumatic subarachnoid haemorrhage?', 'Ruptured berry aneurysm'], ['Classic subarachnoid haemorrhage headache?', 'Sudden thunderclap — worst headache of life'],
['IV thrombolysis window in ischaemic stroke?', 'Within 4.5 hours of onset, in eligible patients'], ['Thrombectomy window for large-vessel occlusion?', 'Up to 24 hours in selected patients'],
['Amaurosis fugax suggests?', 'Brief loss of vision in one eye from retinal ischaemia — often carotid disease'], ['Main risk factor for lacunar stroke?', 'High blood pressure (small vessel disease)'],
['Bell palsy vs stroke facial weakness?', 'Bell palsy involves the forehead; stroke spares it'], ['Bell palsy treatment within 72 hours?', 'Oral steroids'],
['First drug for status epilepticus?', 'A benzodiazepine (e.g. lorazepam, buccal midazolam)'], ['Practical definition of status epilepticus?', 'Seizure over 5 minutes, or repeated seizures without recovery'],
['Juvenile myoclonic epilepsy typical feature?', 'Morning jerks, worse after sleep loss'], ['Seizure drug avoided in pregnancy because of birth defects?', 'Sodium valproate'],
['First-line drug for childhood absence epilepsy?', 'Ethosuximide'], ['Core features of Parkinson disease?', 'Slowness (bradykinesia) plus rest tremor or rigidity'],
['Tremor that improves with a little alcohol?', 'Essential tremor (action/postural)'], ['Parkinson drugs linked to impulse control disorders?', 'Dopamine agonists'],
['Neuroleptic malignant syndrome features?', 'Fever, rigidity, confusion, high CK after an antipsychotic'], ['Normal pressure hydrocephalus triad?', 'Gait problem, urinary incontinence, memory loss'],
['Most common cause of dementia?', 'Alzheimer disease'], ['Visual hallucinations, fluctuating alertness and parkinsonism?', 'Dementia with Lewy bodies'],
['Reversible dementia causes to test?', 'B12, thyroid, syphilis, NPH, depression'], ['Wernicke encephalopathy triad and treatment?', 'Confusion, ataxia, eye movement palsy — give thiamine'],
['Guillain-Barré syndrome typical picture?', 'Ascending weakness with lost reflexes after an infection'], ['Key danger to watch in Guillain-Barré?', 'Breathing failure and autonomic instability'],
['Antibody in most myasthenia gravis?', 'Acetylcholine receptor antibody'], ['Myasthenic crisis danger?', 'Respiratory failure'],
['Lambert-Eaton syndrome association?', 'Small cell lung cancer; strength improves briefly with effort'], ['Typical MS lesion sites on MRI?', 'Periventricular, juxtacortical, infratentorial, spinal cord'],
['Uhthoff phenomenon?', 'Temporary worsening of MS symptoms with heat'], ['Lhermitte sign?', 'Electric shock down the spine on bending the neck — cervical cord'],
['Migraine prevention options?', 'Propranolol, amitriptyline, topiramate, flunarizine'], ['Cluster headache features?', 'Severe one-sided eye pain with tearing, 15–180 min, in bouts'],
['Cluster attack treatment?', '100% oxygen or sumatriptan injection'], ['Idiopathic intracranial hypertension typical patient?', 'Young woman with obesity; headache and papilloedema'],
['Giant cell arteritis — why urgent?', 'Risk of permanent blindness; age over 50, jaw pain on chewing, high ESR — steroids now'], ['First-line drug for trigeminal neuralgia?', 'Carbamazepine'],
['Restless legs — which blood test?', 'Ferritin (iron stores)'], ['Narcolepsy hallmark?', 'Cataplexy — sudden weakness triggered by emotion'],
['Obstructive sleep apnoea treatment?', 'CPAP'], ['Usual age range for febrile seizures?', 'About 6 months to 5 years'],
['Head circumference rising too fast suggests?', 'Hydrocephalus'], ['Cushing reflex?', 'High BP, slow pulse, irregular breathing — raised brain pressure'],
['Early sign of uncal herniation?', 'Same-side dilated pupil (CN III compression)'], ['Extradural haematoma classic picture?', 'Lucid interval; lens-shaped bleed; middle meningeal artery'],
['Subdural haematoma common in?', 'Older people, alcohol use, blood thinners; crescent-shaped'], ['Adult bacterial meningitis initial treatment?', 'Ceftriaxone (± vancomycin) with dexamethasone'],
['Herpes encephalitis treatment?', 'IV acyclovir — temporal lobes affected'], ['Common cause of new seizures in India?', 'Neurocysticercosis (pork tapeworm cysts)'],
['Tetanus key feature?', 'Lockjaw (trismus) and muscle spasms'], ['Red flags for cord compression in cancer?', 'Back pain with leg weakness and a sensory level'],
['Syringomyelia classic sign?', 'Cape-like loss of pain and temperature with touch preserved'], ['B12 deficiency neurological signs?', 'Numbness, poor position sense, unsteady gait'],
['Bedside tests for carpal tunnel?', 'Phalen and Tinel tests; confirm with nerve conduction'], ['Diabetic neuropathy pattern?', 'Length-dependent glove-and-stocking'],
['Charcot-Marie-Tooth clue?', 'High-arched feet and thin lower legs'], ['ALS examination mix?', 'Upper plus lower motor neuron signs, no sensory loss'],
['Huntington disease inheritance?', 'Autosomal dominant CAG repeat'], ['Wilson disease eye sign?', 'Kayser-Fleischer ring'],
['Tension-type headache character?', 'Band-like pressure on both sides, no vomiting'], ['Episodes of vertigo, hearing loss and ringing?', 'Ménière disease'],
['Positive Dix-Hallpike test means?', 'Posterior canal BPPV'], ['HINTS exam is used for?', 'Telling stroke apart from vestibular neuritis in acute vertigo'],
['Transient global amnesia?', 'Sudden temporary inability to form new memories, clearing within 24 hours']
];
