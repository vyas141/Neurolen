/* Neurolen — "Who You Are": minimalist state → symbol transformation. Coded rule engine, works offline. */
(function () {
  const N = window.NL; if (!N) return;
  const { V, AFTER, A, t, esc, $ } = N;
  const L = a => window.NLL(a);
  const pid = () => N.cur().id;

  /* ---------- emblems (100×100 line art) ---------- */
  const G = {
    cage: '<path d="M26 82V40a24 24 0 0 1 48 0v42"/><path d="M20 82h60M38 82V24M50 82V16M62 82V24"/><circle cx="50" cy="56" r="8" opacity=".55"/><path d="M42 82c0-10 16-10 16 0" opacity=".55"/><rect x="44" y="64" width="12" height="10" rx="2"/>',
    lion: '<path d="M77.0 52.0Q86.7 61.8 73.4 65.5Q76.9 78.9 63.5 75.4Q59.8 88.7 50.0 79.0Q40.2 88.7 36.5 75.4Q23.1 78.9 26.6 65.5Q13.3 61.8 23.0 52.0Q13.3 42.2 26.6 38.5Q23.1 25.1 36.5 28.6Q40.2 15.3 50.0 25.0Q59.8 15.3 63.5 28.6Q76.9 25.1 73.4 38.5Q86.7 42.2 77.0 52.0z"/><circle cx="50" cy="53" r="17"/><path d="M37 41a5 5 0 0 1 7-3M63 41a5 5 0 0 0-7-3"/><circle cx="44" cy="50" r="1.8" fill="currentColor"/><circle cx="56" cy="50" r="1.8" fill="currentColor"/><path d="M46 57h8l-4 4z" fill="currentColor"/><path d="M50 61v3M50 64c-2 2-5 2-6 0M50 64c2 2 5 2 6 0"/>',
    cloud: '<path d="M28 60a12 12 0 0 1 2-24 17 17 0 0 1 32-5 13 13 0 0 1 10 29z"/><path d="M34 70l-4 10M46 70l-4 10M58 70l-4 10M68 68l-3 7"/><path d="M52 62l-6 10h8l-6 10" opacity=".7"/>',
    sun: '<path d="M14 72h72"/><path d="M28 72a22 22 0 0 1 44 0"/><path d="M50 36v-12M32 44l-8-8M68 44l8-8M22 60H12M78 60h10"/><path d="M24 82h52M34 90h32" opacity=".6"/>',
    web: '<path d="M50 14v72M14 50h72M24 24l52 52M76 24L24 76"/><path d="M50 30l14 6 6 14-6 14-14 6-14-6-6-14 6-14z"/><path d="M50 20l21 9 9 21-9 21-21 9-21-9-9-21 9-21z" opacity=".7"/><path d="M40 44c8-6 14 10 22 2s-12-10-18 2 10 14 14 4" opacity=".8"/>',
    compass: '<circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="27" opacity=".4"/><path d="M50 22l8 28-8 28-8-28z"/><path d="M50 22l8 28H42z" fill="currentColor" opacity=".55"/><circle cx="50" cy="50" r="3"/><path d="M50 10v6M50 84v6M10 50h6M84 50h6"/>',
    mirror: '<ellipse cx="50" cy="44" rx="22" ry="28"/><path d="M50 72v14M38 88h24"/><path d="M40 22l8 14-6 8 10 10-4 12" /><path d="M48 36l10-4M52 54l10 4" opacity=".7"/>',
    eagle: '<path d="M50 46c-10-12-26-16-40-12 10 4 18 10 22 18-6-2-12-2-16 0 10 2 20 8 26 16 2 4 6 6 8 6s6-2 8-6c6-8 16-14 26-16-4-2-10-2-16 0 4-8 12-14 22-18-14-4-30 0-40 12z"/><path d="M46 40c0-6 8-6 8 0" /><path d="M50 74v10" />',
    fire: '<path d="M50 88c-16 0-26-11-26-25 0-14 12-22 12-36 8 6 12 14 12 20 4-4 6-12 4-20 14 8 22 22 22 36 0 14-10 25-24 25z"/><path d="M50 88c-7 0-11-5-11-11 0-7 6-10 7-17 6 4 13 10 13 17 0 6-4 11-9 11z" opacity=".7"/>',
    mountain: '<path d="M8 82l28-46 14 22 10-14 32 38z"/><path d="M30 46l6-10 6 10-6-3z" fill="currentColor" opacity=".5"/><path d="M56 50l4-6 6 8" opacity=".7"/><path d="M8 82h84"/>',
    ember: '<path d="M50 78c-9 0-14-6-14-13 0-8 7-11 8-18 7 5 14 11 14 18 0 7-4 13-8 13z" opacity=".6"/><path d="M30 82h40"/><circle cx="38" cy="40" r="1.5" fill="currentColor" opacity=".5"/><circle cx="62" cy="34" r="1.5" fill="currentColor" opacity=".4"/><circle cx="54" cy="24" r="1" fill="currentColor" opacity=".3"/>',
    tree: '<circle cx="50" cy="34" r="20"/><circle cx="36" cy="44" r="12" opacity=".7"/><circle cx="64" cy="44" r="12" opacity=".7"/><path d="M50 54v24"/><path d="M50 78c-6 4-14 6-22 6M50 78c6 4 14 6 22 6M50 78v10M44 82l-8 8M56 82l8 8"/>',
    island: '<path d="M26 62c6-10 14-14 24-14s18 4 24 14z"/><path d="M50 48V30M50 30c-6-4-12-2-16 2M50 30c6-4 12-2 16 2M50 30c-2-6-6-8-10-8" opacity=".7"/><path d="M12 70c6 3 10 3 16 0s10-3 16 0 10 3 16 0 10-3 16 0 6 3 12 0M20 80c6 3 10 3 16 0s10-3 16 0 10 3 16 0 6 3 12 0" opacity=".55"/>',
    lighthouse: '<path d="M40 86l4-46h12l4 46z"/><path d="M42 40h16l-2-10H44z"/><path d="M47 30v-6h6v6"/><path d="M42 58h16M41 72h18" opacity=".6"/><path d="M56 34l30-10M56 36l30 6M44 34L14 24M44 36l-30 6" opacity=".75"/><path d="M28 86h44"/>',
    maze: '<rect x="14" y="14" width="72" height="72" rx="4"/><path d="M14 30h56v42H30V46h24v14"/><path d="M42 86V72" opacity=".6"/>',
    phoenix: '<path d="M50 52c-8-14-22-24-38-24 8 6 12 14 14 22-6-2-10-1-14 2 10 2 20 6 26 12M50 52c8-14 22-24 38-24-8 6-12 14-14 22 6-2 10-1 14 2-10 2-20 6-26 12"/><circle cx="50" cy="40" r="5"/><path d="M50 56c-4 10-10 16-16 26M50 56c0 10 0 18 0 30M50 56c4 10 10 16 16 26"/>',
    whirl: '<path d="M50 50a4 4 0 1 1 4-4 10 10 0 0 1-12 12 16 16 0 0 1 16-20 22 22 0 0 1-22 28 28 28 0 0 1 28-34 34 34 0 0 1-34 40"/>',
    anchor: '<circle cx="50" cy="20" r="6"/><path d="M50 26v58M36 38h28"/><path d="M18 60c0 16 14 24 32 24s32-8 32-24"/><path d="M18 60l-6 6M18 60l6 6M82 60l-6 6M82 60l6 6"/>',
    stone: '<path d="M22 70c-6-14 4-30 20-32 10-10 30-6 34 6 10 6 10 22 0 28-14 8-44 8-54-2z"/><path d="M40 54l8 4M56 48l6 6" opacity=".6"/><path d="M50 22v-8M40 26l-4-6M60 26l4-6" opacity=".5"/>',
    river: '<path d="M10 34c14-8 26 8 40 0s26-8 40 0M10 52c14-8 26 8 40 0s26-8 40 0M10 70c14-8 26 8 40 0s26-8 40 0"/><ellipse cx="50" cy="61" rx="6" ry="3" opacity=".6"/>',
    thorn: '<path d="M50 88V12"/><path d="M50 24l-12-6M50 38l12-6M50 52l-12-6M50 66l12-6M50 78l-10-4"/><path d="M38 18l-2 4M62 32l2 4M38 46l-2 4M62 60l2 4" opacity=".6"/>',
    rose: '<path d="M50 44c-10 0-16-6-16-14 0-6 4-12 16-14 12 2 16 8 16 14 0 8-6 14-16 14z"/><path d="M50 22c-6 2-8 8-4 12 4 3 10 0 8-6"/><path d="M50 44v42"/><path d="M50 62c-8-4-16-2-20 4 8 2 14 0 20-4zM50 70c8-4 16-2 20 4-8 2-14 0-20-4z"/>',
    avalanche: '<path d="M12 86L60 24l28 62z"/><rect x="18" y="20" width="10" height="10" rx="2" transform="rotate(20 23 25)"/><rect x="34" y="10" width="8" height="8" rx="2" transform="rotate(-15 38 14)"/><rect x="24" y="40" width="7" height="7" rx="2"/><path d="M60 24l-8 16 10 6-6 14" opacity=".6"/>',
    stairs: '<path d="M14 86V72h16V58h16V44h16V30h16V16h8"/><path d="M60 18l10-10 10 10M70 8v22" opacity=".8"/><path d="M14 86h72" opacity=".5"/>',
    frozen: '<ellipse cx="50" cy="66" rx="38" ry="14"/><path d="M30 62l10 4 6-6 10 8 8-4" opacity=".7"/><path d="M50 14v28M38 20l24 16M62 20L38 36M44 14l6 6 6-6M44 42l6-6 6 6"/>',
    sprout: '<path d="M50 84V48"/><path d="M50 56c-4-14-16-20-28-18 2 12 14 20 28 18zM50 48c4-14 16-22 28-20-2 12-14 22-28 20z"/><path d="M24 84h52M32 90h36" opacity=".55"/>',
    shell: '<path d="M14 58c0-18 16-30 36-30s36 12 36 30z"/><path d="M14 58c8 8 22 12 36 12s28-4 36-12"/><path d="M50 28v30M36 31l6 27M64 31l-6 27M24 40l12 18M76 40L64 58" opacity=".6"/>',
    pearl: '<path d="M12 50c6-16 22-24 38-24s32 8 38 24"/><path d="M12 62c6 14 22 22 38 22s32-8 38-22z"/><circle cx="50" cy="60" r="10"/><path d="M45 56a5 5 0 0 1 5-3" opacity=".8"/><path d="M50 40v-8M38 44l-4-6M62 44l4-6" opacity=".6"/>'
  };
  const svg = k => '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + G[k] + '</svg>';

  /* ---------- 14 state → solution pairs ---------- */
  const P = (id, emo, st, stG, so, soG, col, mirror, ans, step, brain) => ({ id, emo, st, stG, so, soG, col, mirror, ans, step, brain });
  const PAIRS = [
    P('fear', ['Fear', 'భయం', 'ಭಯ'], ['Shadow Cage', 'నీడ పంజరం', 'ನೆರಳಿನ ಪಂಜರ'], 'cage', ['Lion', 'సింహం', 'ಸಿಂಹ'], 'lion', '#FBBF24',
      ['Something feels unsafe, and part of you is bracing to protect you.', 'ఏదో సురక్షితంగా లేదనిపిస్తోంది, మిమ్మల్ని కాపాడటానికి మీలో ఒక భాగం సిద్ధమవుతోంది.', 'ಏನೋ ಸುರಕ್ಷಿತವಲ್ಲ ಎನಿಸುತ್ತಿದೆ, ನಿಮ್ಮನ್ನು ರಕ್ಷಿಸಲು ನಿಮ್ಮೊಳಗಿನ ಒಂದು ಭಾಗ ಸಜ್ಜಾಗುತ್ತಿದೆ.'],
      ['Courage is not the absence of fear — it is one step taken while fear walks beside you. Name exactly what you fear, then ask: what is the smallest brave action I can take today? Do that one thing. The lion grows every time you act anyway.', 'ధైర్యం అంటే భయం లేకపోవడం కాదు — భయం పక్కనే ఉన్నా ఒక అడుగు వేయడం. మీరు సరిగ్గా దేనికి భయపడుతున్నారో పేరు పెట్టండి, తర్వాత అడగండి: ఈరోజు నేను చేయగల అతి చిన్న ధైర్యమైన పని ఏమిటి? ఆ ఒక్కటి చేయండి. భయం ఉన్నా మీరు చేసిన ప్రతిసారీ సింహం పెరుగుతుంది.', 'ಧೈರ್ಯ ಎಂದರೆ ಭಯ ಇಲ್ಲದಿರುವುದಲ್ಲ — ಭಯ ಜೊತೆಗಿದ್ದರೂ ಒಂದು ಹೆಜ್ಜೆ ಇಡುವುದು. ನಿಖರವಾಗಿ ಯಾವುದಕ್ಕೆ ಭಯಪಡುತ್ತೀರಿ ಎಂದು ಹೆಸರಿಸಿ, ನಂತರ ಕೇಳಿ: ಇಂದು ನಾನು ಮಾಡಬಹುದಾದ ಅತಿ ಸಣ್ಣ ಧೈರ್ಯದ ಕೆಲಸ ಯಾವುದು? ಆ ಒಂದನ್ನು ಮಾಡಿ. ಭಯವಿದ್ದರೂ ನೀವು ಮಾಡಿದ ಪ್ರತಿ ಬಾರಿ ಸಿಂಹ ಬೆಳೆಯುತ್ತದೆ.'],
      ['Write the fear in one sentence, then one tiny action against it — and do it now.', 'భయాన్ని ఒక వాక్యంలో రాయండి, దానికి ఎదురుగా ఒక చిన్న పని రాసి — ఇప్పుడే చేయండి.', 'ಭಯವನ್ನು ಒಂದು ವಾಕ್ಯದಲ್ಲಿ ಬರೆಯಿರಿ, ಅದರ ವಿರುದ್ಧ ಒಂದು ಸಣ್ಣ ಕೆಲಸ ಬರೆದು — ಈಗಲೇ ಮಾಡಿ.'],
      ['Naming a fear quiets the amygdala; acting despite it teaches the brain the threat is survivable.', 'భయానికి పేరు పెడితే అమిగ్డలా నెమ్మదిస్తుంది; భయం ఉన్నా చేస్తే ఆ ప్రమాదాన్ని తట్టుకోగలమని మెదడు నేర్చుకుంటుంది.', 'ಭಯಕ್ಕೆ ಹೆಸರಿಟ್ಟರೆ ಅಮಿಗ್ಡಲಾ ಶಾಂತವಾಗುತ್ತದೆ; ಭಯವಿದ್ದರೂ ಮಾಡಿದರೆ ಆ ಅಪಾಯವನ್ನು ಎದುರಿಸಬಹುದು ಎಂದು ಮೆದುಳು ಕಲಿಯುತ್ತದೆ.']),
    P('sad', ['Sadness or hurt', 'విచారం / బాధ', 'ದುಃಖ / ನೋವು'], ['Storm Cloud', 'తుఫాను మేఘం', 'ಬಿರುಗಾಳಿ ಮೋಡ'], 'cloud', ['Rising Sun', 'ఉదయించే సూర్యుడు', 'ಉದಯಿಸುವ ಸೂರ್ಯ'], 'sun', '#FB923C',
      ['You are carrying hurt, and it is okay that it rains inside today.', 'మీరు బాధను మోస్తున్నారు; ఈరోజు లోపల వర్షం కురుస్తున్నా పర్వాలేదు.', 'ನೀವು ನೋವನ್ನು ಹೊತ್ತಿದ್ದೀರಿ; ಇಂದು ಒಳಗೆ ಮಳೆ ಸುರಿದರೂ ಪರವಾಗಿಲ್ಲ.'],
      ['Sadness is love or hope that has nowhere to go right now. Let it move instead of pushing it away — feel it, then give your body light, movement and one kind voice. The sun does not argue with the storm; it simply rises again.', 'విచారం అంటే ఇప్పుడు వెళ్ళే దారి లేని ప్రేమ లేదా ఆశ. దాన్ని నెట్టివేయకుండా కదలనివ్వండి — అనుభవించండి, తర్వాత శరీరానికి వెలుతురు, కదలిక, ఒక దయగల గొంతు ఇవ్వండి. సూర్యుడు తుఫానుతో వాదించడు; మళ్ళీ ఉదయిస్తాడు.', 'ದುಃಖ ಎಂದರೆ ಈಗ ಹೋಗಲು ದಾರಿಯಿಲ್ಲದ ಪ್ರೀತಿ ಅಥವಾ ಆಸೆ. ಅದನ್ನು ತಳ್ಳದೆ ಹರಿಯಲು ಬಿಡಿ — ಅನುಭವಿಸಿ, ನಂತರ ದೇಹಕ್ಕೆ ಬೆಳಕು, ಚಲನೆ, ಒಂದು ದಯೆಯ ಧ್ವನಿ ನೀಡಿ. ಸೂರ್ಯ ಬಿರುಗಾಳಿಯೊಂದಿಗೆ ವಾದಿಸುವುದಿಲ್ಲ; ಮತ್ತೆ ಉದಯಿಸುತ್ತಾನೆ.'],
      ['Stand in daylight or by a window for 2 minutes, breathe slowly, and message one person you trust.', '2 నిమిషాలు పగటి వెలుతురులో లేదా కిటికీ దగ్గర నిలబడి, నెమ్మదిగా శ్వాసించి, నమ్మే ఒక వ్యక్తికి మెసేజ్ పంపండి.', '2 ನಿಮಿಷ ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ಅಥವಾ ಕಿಟಕಿ ಬಳಿ ನಿಂತು, ನಿಧಾನವಾಗಿ ಉಸಿರಾಡಿ, ನಂಬುವ ಒಬ್ಬರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.'],
      ['Light, movement and connection lift serotonin and help the brain\'s mood circuits recover.', 'వెలుతురు, కదలిక, అనుబంధం సెరోటోనిన్ పెంచి మెదడు మూడ్ సర్క్యూట్లు కోలుకోవడానికి సహాయపడతాయి.', 'ಬೆಳಕು, ಚಲನೆ, ಸಂಪರ್ಕ ಸೆರೋಟೋನಿನ್ ಹೆಚ್ಚಿಸಿ ಮೆದುಳಿನ ಮನಸ್ಥಿತಿ ಸರ್ಕ್ಯೂಟ್ ಚೇತರಿಸಲು ನೆರವಾಗುತ್ತವೆ.']),
    P('over', ['Overthinking', 'అతిగా ఆలోచించడం', 'ಅತಿಯಾಗಿ ಯೋಚಿಸುವುದು'], ['Tangled Web', 'చిక్కుబడ్డ వల', 'ಸಿಕ್ಕುಬಿದ್ದ ಬಲೆ'], 'web', ['Compass', 'దిక్సూచి', 'ದಿಕ್ಸೂಚಿ'], 'compass', '#22D3EE',
      ['Your mind is working very hard to keep you safe by thinking of everything.', 'అన్నిటి గురించీ ఆలోచించి మిమ్మల్ని కాపాడాలని మీ మనసు చాలా కష్టపడుతోంది.', 'ಎಲ್ಲದರ ಬಗ್ಗೆ ಯೋಚಿಸಿ ನಿಮ್ಮನ್ನು ಕಾಪಾಡಲು ನಿಮ್ಮ ಮನಸ್ಸು ತುಂಬಾ ಶ್ರಮಿಸುತ್ತಿದೆ.'],
      ['More thinking will not untangle this — direction will. Separate what you can control from what you cannot. Pick one thing you can control and decide only the next step. A compass does not show the whole road, just the right direction.', 'ఇంకా ఆలోచిస్తే ఇది విడిపోదు — దిశ విడదీస్తుంది. మీ చేతిలో ఉన్నవి, లేనివి వేరు చేయండి. చేతిలో ఉన్న ఒక్కటి ఎంచుకుని తర్వాతి అడుగు మాత్రమే నిర్ణయించండి. దిక్సూచి దారి మొత్తం చూపదు, సరైన దిశ మాత్రమే చూపిస్తుంది.', 'ಇನ್ನಷ್ಟು ಯೋಚನೆ ಇದನ್ನು ಬಿಡಿಸದು — ದಿಕ್ಕು ಬಿಡಿಸುತ್ತದೆ. ನಿಮ್ಮ ಕೈಯಲ್ಲಿರುವುದು, ಇಲ್ಲದಿರುವುದನ್ನು ಬೇರ್ಪಡಿಸಿ. ಕೈಯಲ್ಲಿರುವ ಒಂದನ್ನು ಆರಿಸಿ ಮುಂದಿನ ಹೆಜ್ಜೆ ಮಾತ್ರ ನಿರ್ಧರಿಸಿ. ದಿಕ್ಸೂಚಿ ಇಡೀ ದಾರಿ ತೋರಿಸದು, ಸರಿಯಾದ ದಿಕ್ಕು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.'],
      ['Set a 2-minute timer, write every thought down, then circle the one you can act on today.', '2 నిమిషాల టైమర్ పెట్టి, ప్రతి ఆలోచనా రాయండి, ఈరోజు చేయగలిగే ఒక్కదానికి గుండ్రం గీయండి.', '2 ನಿಮಿಷದ ಟೈಮರ್ ಇಟ್ಟು, ಪ್ರತಿ ಯೋಚನೆ ಬರೆಯಿರಿ, ಇಂದು ಮಾಡಬಹುದಾದ ಒಂದಕ್ಕೆ ವೃತ್ತ ಹಾಕಿ.'],
      ['Writing thoughts down frees working memory so the prefrontal cortex can choose instead of loop.', 'ఆలోచనలు రాస్తే వర్కింగ్ మెమరీ ఖాళీ అవుతుంది, ప్రిఫ్రంటల్ కార్టెక్స్ లూప్ బదులు ఎంచుకోగలుగుతుంది.', 'ಯೋಚನೆ ಬರೆದರೆ ವರ್ಕಿಂಗ್ ಮೆಮೊರಿ ಖಾಲಿಯಾಗುತ್ತದೆ, ಪ್ರಿಫ್ರಂಟಲ್ ಕಾರ್ಟೆಕ್ಸ್ ಸುತ್ತುವ ಬದಲು ಆರಿಸುತ್ತದೆ.']),
    P('doubt', ['Self-doubt', 'ఆత్మ సందేహం', 'ಸ್ವಯಂ ಸಂಶಯ'], ['Cracked Mirror', 'పగిలిన అద్దం', 'ಒಡೆದ ಕನ್ನಡಿ'], 'mirror', ['Eagle', 'గద్ద', 'ಗರುಡ'], 'eagle', '#A78BFA',
      ['A voice inside is questioning whether you are enough.', 'మీరు సరిపోతారా అని లోపల ఒక గొంతు ప్రశ్నిస్తోంది.', 'ನೀವು ಸಾಕೇ ಎಂದು ಒಳಗಿನ ಒಂದು ಧ್ವನಿ ಪ್ರಶ್ನಿಸುತ್ತಿದೆ.'],
      ['Doubt speaks loudly, but it is not evidence. Look at what you have already survived and learned — that is your real reflection. Eagles rise by facing the wind, not by waiting for calm air. Act from your strengths, not from the crack.', 'సందేహం గట్టిగా మాట్లాడుతుంది, కానీ అది సాక్ష్యం కాదు. మీరు ఇప్పటికే దాటినవి, నేర్చుకున్నవి చూడండి — అదే మీ నిజమైన ప్రతిబింబం. గద్దలు గాలికి ఎదురుగా ఎగురుతాయి, ప్రశాంత గాలి కోసం ఎదురుచూడవు. పగులు నుండి కాదు, మీ బలాల నుండి పని చేయండి.', 'ಸಂಶಯ ಜೋರಾಗಿ ಮಾತನಾಡುತ್ತದೆ, ಆದರೆ ಅದು ಸಾಕ್ಷ್ಯವಲ್ಲ. ನೀವು ಈಗಾಗಲೇ ದಾಟಿದ್ದು, ಕಲಿತದ್ದನ್ನು ನೋಡಿ — ಅದೇ ನಿಮ್ಮ ನಿಜವಾದ ಪ್ರತಿಬಿಂಬ. ಗರುಡ ಗಾಳಿಯನ್ನು ಎದುರಿಸಿ ಏರುತ್ತದೆ, ಶಾಂತ ಗಾಳಿಗೆ ಕಾಯುವುದಿಲ್ಲ. ಬಿರುಕಿನಿಂದಲ್ಲ, ನಿಮ್ಮ ಶಕ್ತಿಯಿಂದ ಕೆಲಸ ಮಾಡಿ.'],
      ['List three things you have done well this year, and read them aloud slowly.', 'ఈ సంవత్సరం మీరు బాగా చేసిన మూడు పనులు రాసి, నెమ్మదిగా బిగ్గరగా చదవండి.', 'ಈ ವರ್ಷ ನೀವು ಚೆನ್ನಾಗಿ ಮಾಡಿದ ಮೂರು ಕೆಲಸ ಬರೆದು, ನಿಧಾನವಾಗಿ ಗಟ್ಟಿಯಾಗಿ ಓದಿ.'],
      ['Recalling real successes activates reward pathways and weakens the negative self-talk loop.', 'నిజమైన విజయాలు గుర్తు చేసుకుంటే రివార్డ్ మార్గాలు చురుకై, ప్రతికూల స్వీయ-సంభాషణ లూప్ బలహీనపడుతుంది.', 'ನಿಜವಾದ ಯಶಸ್ಸು ನೆನೆದರೆ ಬಹುಮಾನ ಮಾರ್ಗ ಸಕ್ರಿಯವಾಗಿ, ನಕಾರಾತ್ಮಕ ಸ್ವ-ಮಾತಿನ ಲೂಪ್ ದುರ್ಬಲವಾಗುತ್ತದೆ.']),
    P('anger', ['Anger', 'కోపం', 'ಕೋಪ'], ['Wildfire', 'కార్చిచ్చు', 'ಕಾಳ್ಗಿಚ್ಚು'], 'fire', ['Mountain', 'పర్వతం', 'ಪರ್ವತ'], 'mountain', '#60A5FA',
      ['Something crossed a line that matters to you, and the fire wants to protect it.', 'మీకు ముఖ్యమైన ఒక హద్దును ఏదో దాటింది, దాన్ని కాపాడాలని నిప్పు కోరుకుంటోంది.', 'ನಿಮಗೆ ಮುಖ್ಯವಾದ ಒಂದು ಗಡಿಯನ್ನು ಏನೋ ದಾಟಿದೆ, ಅದನ್ನು ಕಾಪಾಡಲು ಬೆಂಕಿ ಬಯಸುತ್ತಿದೆ.'],
      ['Anger carries an important message: a boundary or value was hurt. Cool the fire first, then speak from the mountain — steady, clear and unmoved. Respond later with words, not now with heat.', 'కోపం ఒక ముఖ్యమైన సందేశం తెస్తుంది: ఒక హద్దు లేదా విలువ గాయపడింది. ముందు నిప్పు చల్లార్చండి, తర్వాత పర్వతంలా మాట్లాడండి — స్థిరంగా, స్పష్టంగా, కదలకుండా. ఇప్పుడు వేడితో కాదు, తర్వాత మాటలతో స్పందించండి.', 'ಕೋಪ ಒಂದು ಮುಖ್ಯ ಸಂದೇಶ ತರುತ್ತದೆ: ಒಂದು ಗಡಿ ಅಥವಾ ಮೌಲ್ಯಕ್ಕೆ ನೋವಾಗಿದೆ. ಮೊದಲು ಬೆಂಕಿ ತಣಿಸಿ, ನಂತರ ಪರ್ವತದಂತೆ ಮಾತನಾಡಿ — ಸ್ಥಿರ, ಸ್ಪಷ್ಟ, ಅಚಲ. ಈಗ ಬಿಸಿಯಿಂದಲ್ಲ, ನಂತರ ಮಾತಿನಿಂದ ಪ್ರತಿಕ್ರಿಯಿಸಿ.'],
      ['Breathe out longer than you breathe in, 6 times, and unclench your jaw and hands.', 'లోపలికి కంటే ఎక్కువసేపు బయటకు 6 సార్లు శ్వాస వదలండి, దవడ, చేతులు వదులు చేయండి.', 'ಒಳಗೆಳೆಯುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಹೊತ್ತು 6 ಬಾರಿ ಉಸಿರು ಬಿಡಿ, ದವಡೆ ಮತ್ತು ಕೈ ಸಡಿಲಿಸಿ.'],
      ['Long exhales activate the vagus nerve and give the prefrontal "brakes" time to catch the amygdala.', 'పొడవైన ఉచ్ఛ్వాసాలు వేగస్ నరాన్ని చురుకుపరిచి, అమిగ్డలాను పట్టుకోవడానికి ప్రిఫ్రంటల్ "బ్రేకులకు" సమయం ఇస్తాయి.', 'ದೀರ್ಘ ಉಸಿರು ಬಿಡುವಿಕೆ ವೇಗಸ್ ನರ ಸಕ್ರಿಯಗೊಳಿಸಿ, ಅಮಿಗ್ಡಲಾ ಹಿಡಿಯಲು ಪ್ರಿಫ್ರಂಟಲ್ "ಬ್ರೇಕ್‌ಗೆ" ಸಮಯ ನೀಡುತ್ತದೆ.']),
    P('tired', ['Exhaustion', 'అలసట', 'ಆಯಾಸ'], ['Dim Ember', 'ఆరిపోతున్న నిప్పు', 'ಆರುತ್ತಿರುವ ಕೆಂಡ'], 'ember', ['Rooted Tree', 'వేళ్ళూనిన చెట్టు', 'ಬೇರೂರಿದ ಮರ'], 'tree', '#4ADE80',
      ['You have been giving a lot, and your energy is running low.', 'మీరు చాలా ఇస్తూ వచ్చారు, మీ శక్తి తగ్గిపోతోంది.', 'ನೀವು ತುಂಬಾ ನೀಡುತ್ತಾ ಬಂದಿದ್ದೀರಿ, ನಿಮ್ಮ ಶಕ್ತಿ ಕಡಿಮೆಯಾಗುತ್ತಿದೆ.'],
      ['Rest is not weakness — it is how roots grow. Today, protect your energy: drop one non-essential task, eat, drink water and sleep on time. A tree with deep roots stands tall even after a long season.', 'విశ్రాంతి బలహీనత కాదు — వేళ్ళు పెరిగేది అలాగే. ఈరోజు మీ శక్తిని కాపాడుకోండి: అవసరం లేని ఒక పని వదిలేయండి, తినండి, నీళ్ళు తాగండి, సమయానికి నిద్రపోండి. లోతైన వేళ్ళున్న చెట్టు సుదీర్ఘ కాలం తర్వాత కూడా నిటారుగా నిలుస్తుంది.', 'ವಿಶ್ರಾಂತಿ ದೌರ್ಬಲ್ಯವಲ್ಲ — ಬೇರು ಬೆಳೆಯುವುದು ಹೀಗೆಯೇ. ಇಂದು ನಿಮ್ಮ ಶಕ್ತಿ ಕಾಪಾಡಿ: ಅಗತ್ಯವಿಲ್ಲದ ಒಂದು ಕೆಲಸ ಬಿಡಿ, ತಿನ್ನಿ, ನೀರು ಕುಡಿಯಿರಿ, ಸಮಯಕ್ಕೆ ಮಲಗಿ. ಆಳವಾದ ಬೇರಿನ ಮರ ದೀರ್ಘ ಋತುವಿನ ನಂತರವೂ ನೇರವಾಗಿ ನಿಲ್ಲುತ್ತದೆ.'],
      ['Drink a glass of water, stretch your arms up, and close your eyes for 2 slow minutes.', 'ఒక గ్లాసు నీళ్ళు తాగి, చేతులు పైకి చాపి, 2 నిమిషాలు నెమ్మదిగా కళ్ళు మూసుకోండి.', 'ಒಂದು ಲೋಟ ನೀರು ಕುಡಿದು, ಕೈ ಮೇಲಕ್ಕೆ ಚಾಚಿ, 2 ನಿಮಿಷ ನಿಧಾನವಾಗಿ ಕಣ್ಣು ಮುಚ್ಚಿ.'],
      ['Rest and water restore the brain\'s fuel and clear waste, improving focus and mood.', 'విశ్రాంతి, నీరు మెదడు ఇంధనాన్ని పునరుద్ధరించి వ్యర్థాలు తొలగిస్తాయి, ఏకాగ్రత, మూడ్ మెరుగవుతాయి.', 'ವಿಶ್ರಾಂತಿ, ನೀರು ಮೆದುಳಿನ ಇಂಧನ ಮರುಪೂರೈಸಿ ತ್ಯಾಜ್ಯ ತೆಗೆಯುತ್ತವೆ, ಏಕಾಗ್ರತೆ ಮತ್ತು ಮನಸ್ಥಿತಿ ಸುಧಾರಿಸುತ್ತದೆ.']),
    P('lonely', ['Loneliness', 'ఒంటరితనం', 'ಒಂಟಿತನ'], ['Still Island', 'నిశ్చల ద్వీపం', 'ನಿಶ್ಚಲ ದ್ವೀಪ'], 'island', ['Lighthouse', 'లైట్‌హౌస్', 'ದೀಪಸ್ತಂಭ'], 'lighthouse', '#FDE68A',
      ['You feel unseen right now, far from the people you need.', 'ఇప్పుడు ఎవరూ చూడనట్టు, మీకు కావాల్సిన వ్యక్తులకు దూరంగా ఉన్నట్టు అనిపిస్తోంది.', 'ಈಗ ಯಾರೂ ನೋಡದಂತೆ, ನಿಮಗೆ ಬೇಕಾದವರಿಂದ ದೂರವಿದ್ದಂತೆ ಅನಿಸುತ್ತಿದೆ.'],
      ['Connection often begins with one small signal. Be a lighthouse: reach out first, gently, without waiting to be found. Even one honest message can build a bridge back to people.', 'అనుబంధం తరచు ఒక చిన్న సంకేతంతో మొదలవుతుంది. లైట్‌హౌస్ అవ్వండి: ఎవరైనా వెతికే వరకు ఆగకుండా, మెల్లగా మీరే ముందు పలకరించండి. ఒక నిజాయితీ మెసేజ్ కూడా మనుషుల దగ్గరకు వంతెన కట్టగలదు.', 'ಸಂಪರ್ಕ ಆಗಾಗ ಒಂದು ಸಣ್ಣ ಸಂಕೇತದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ. ದೀಪಸ್ತಂಭವಾಗಿ: ಯಾರಾದರೂ ಹುಡುಕುವವರೆಗೆ ಕಾಯದೆ, ಮೃದುವಾಗಿ ನೀವೇ ಮೊದಲು ಸಂಪರ್ಕಿಸಿ. ಒಂದು ಪ್ರಾಮಾಣಿಕ ಸಂದೇಶವೂ ಜನರೆಡೆಗೆ ಸೇತುವೆ ಕಟ್ಟಬಲ್ಲದು.'],
      ['Send one short, warm message to someone: "Thinking of you — how are you?"', 'ఎవరికైనా ఒక చిన్న ఆప్యాయ మెసేజ్ పంపండి: "నువ్వు గుర్తొచ్చావు — ఎలా ఉన్నావు?"', 'ಯಾರಿಗಾದರೂ ಒಂದು ಸಣ್ಣ ಆತ್ಮೀಯ ಸಂದೇಶ ಕಳುಹಿಸಿ: "ನೀನು ನೆನಪಾದೆ — ಹೇಗಿದ್ದೀಯ?"'],
      ['Connection releases oxytocin, which calms the stress response and soothes the amygdala.', 'అనుబంధం ఆక్సిటోసిన్ విడుదల చేసి ఒత్తిడి స్పందనను, అమిగ్డలాను శాంతపరుస్తుంది.', 'ಸಂಪರ್ಕ ಆಕ್ಸಿಟೋಸಿನ್ ಬಿಡುಗಡೆ ಮಾಡಿ ಒತ್ತಡ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಅಮಿಗ್ಡಲಾ ಶಾಂತಗೊಳಿಸುತ್ತದೆ.']),
    P('stuck', ['Stuck or lost', 'ఇరుక్కుపోయినట్టు / దారి తప్పినట్టు', 'ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಂತೆ / ದಾರಿ ತಪ್ಪಿದಂತೆ'], ['Maze', 'చిక్కుదారి', 'ಜಟಿಲ ದಾರಿ'], 'maze', ['Phoenix', 'ఫీనిక్స్', 'ಫೀನಿಕ್ಸ್'], 'phoenix', '#F472B6',
      ['You feel stuck, as if every path leads back to the same wall.', 'ప్రతి దారీ అదే గోడ దగ్గరకు తీసుకెళ్తున్నట్టు, ఇరుక్కుపోయినట్టు అనిపిస్తోంది.', 'ಪ್ರತಿ ದಾರಿಯೂ ಅದೇ ಗೋಡೆಗೆ ಮರಳಿಸುವಂತೆ, ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಂತೆ ಅನಿಸುತ್ತಿದೆ.'],
      ['Being stuck often means the old way has ended and a new one is forming. You do not need the whole map — just one new move. Change one small thing today; a phoenix rises from what ended.', 'ఇరుక్కుపోవడం అంటే తరచు పాత దారి ముగిసి కొత్తది ఏర్పడుతోందని. మీకు మొత్తం మ్యాప్ అక్కర్లేదు — ఒక కొత్త అడుగు చాలు. ఈరోజు ఒక చిన్న విషయం మార్చండి; ముగిసినదాని నుండే ఫీనిక్స్ లేస్తుంది.', 'ಸಿಕ್ಕಿಹಾಕಿಕೊಳ್ಳುವುದು ಎಂದರೆ ಆಗಾಗ ಹಳೆಯ ದಾರಿ ಮುಗಿದು ಹೊಸದು ರೂಪುಗೊಳ್ಳುತ್ತಿದೆ ಎಂದರ್ಥ. ನಿಮಗೆ ಇಡೀ ನಕ್ಷೆ ಬೇಡ — ಒಂದು ಹೊಸ ಹೆಜ್ಜೆ ಸಾಕು. ಇಂದು ಒಂದು ಸಣ್ಣ ವಿಷಯ ಬದಲಿಸಿ; ಮುಗಿದುದರಿಂದಲೇ ಫೀನಿಕ್ಸ್ ಏಳುತ್ತದೆ.'],
      ['Write "What is one thing I can do differently today?" and do the first answer for 2 minutes.', '"ఈరోజు నేను భిన్నంగా చేయగల ఒక్క పని ఏమిటి?" అని రాసి, మొదటి సమాధానాన్ని 2 నిమిషాలు చేయండి.', '"ಇಂದು ನಾನು ಬೇರೆಯಾಗಿ ಮಾಡಬಹುದಾದ ಒಂದು ಕೆಲಸ ಯಾವುದು?" ಎಂದು ಬರೆದು, ಮೊದಲ ಉತ್ತರವನ್ನು 2 ನಿಮಿಷ ಮಾಡಿ.'],
      ['Trying something new releases dopamine and opens fresh neural pathways around old patterns.', 'కొత్తది ప్రయత్నిస్తే డోపమైన్ విడుదలై, పాత అలవాట్ల చుట్టూ కొత్త నాడీ మార్గాలు తెరుచుకుంటాయి.', 'ಹೊಸದನ್ನು ಪ್ರಯತ್ನಿಸಿದರೆ ಡೋಪಮೈನ್ ಬಿಡುಗಡೆಯಾಗಿ, ಹಳೆಯ ಮಾದರಿಗಳ ಸುತ್ತ ಹೊಸ ನರ ಮಾರ್ಗ ತೆರೆಯುತ್ತವೆ.']),
    P('anx', ['Restless worry', 'అశాంత ఆందోళన', 'ಚಡಪಡಿಕೆಯ ಚಿಂತೆ'], ['Whirlpool', 'సుడిగుండం', 'ಸುಳಿ'], 'whirl', ['Anchor', 'లంగరు', 'ಲಂಗರು'], 'anchor', '#67E8F9',
      ['Your body is in alarm mode, spinning with "what ifs".', 'మీ శరీరం అలారం మోడ్‌లో ఉంది, "ఒకవేళ అలా అయితే" ఆలోచనలతో తిరుగుతోంది.', 'ನಿಮ್ಮ ದೇಹ ಅಲಾರಂ ಮೋಡ್‌ನಲ್ಲಿದೆ, "ಒಂದು ವೇಳೆ ಹಾಗಾದರೆ" ಯೋಚನೆಗಳಿಂದ ಸುತ್ತುತ್ತಿದೆ.'],
      ['Worry lives in the future; your anchor is this moment. Come back to your body and your breath, then ask what is actually happening right now. Most storms pass faster when you stop swimming against them.', 'ఆందోళన భవిష్యత్తులో ఉంటుంది; మీ లంగరు ఈ క్షణం. శరీరానికి, శ్వాసకు తిరిగి రండి, తర్వాత ఇప్పుడు నిజంగా ఏం జరుగుతోందో అడగండి. ఎదురీదడం ఆపితే చాలా తుఫానులు త్వరగా దాటిపోతాయి.', 'ಚಿಂತೆ ಭವಿಷ್ಯದಲ್ಲಿರುತ್ತದೆ; ನಿಮ್ಮ ಲಂಗರು ಈ ಕ್ಷಣ. ದೇಹ ಮತ್ತು ಉಸಿರಿಗೆ ಮರಳಿ, ನಂತರ ಈಗ ನಿಜವಾಗಿ ಏನಾಗುತ್ತಿದೆ ಎಂದು ಕೇಳಿ. ಎದುರು ಈಜುವುದನ್ನು ನಿಲ್ಲಿಸಿದರೆ ಹೆಚ್ಚಿನ ಬಿರುಗಾಳಿ ಬೇಗ ಕಳೆಯುತ್ತವೆ.'],
      ['Name 5 things you see, 4 you can touch, 3 you hear — breathing slowly between each.', 'మీకు కనిపించే 5, తాకగలిగే 4, వినిపించే 3 విషయాలు చెప్పండి — మధ్యలో నెమ్మదిగా శ్వాసిస్తూ.', 'ಕಾಣುವ 5, ಮುಟ್ಟಬಹುದಾದ 4, ಕೇಳುವ 3 ವಿಷಯ ಹೇಳಿ — ನಡುವೆ ನಿಧಾನವಾಗಿ ಉಸಿರಾಡುತ್ತಾ.'],
      ['Grounding in the senses shifts activity from the alarm circuit to the calming parasympathetic system.', 'ఇంద్రియాలపై దృష్టి అలారం సర్క్యూట్ నుండి ప్రశాంత పారాసింపథెటిక్ వ్యవస్థకు చర్యను మారుస్తుంది.', 'ಇಂದ್ರಿಯಗಳ ಮೇಲೆ ಗಮನ ಅಲಾರಂ ಸರ್ಕ್ಯೂಟ್‌ನಿಂದ ಶಾಂತ ಪ್ಯಾರಾಸಿಂಪಥೆಟಿಕ್ ವ್ಯವಸ್ಥೆಗೆ ಚಟುವಟಿಕೆ ವರ್ಗಾಯಿಸುತ್ತದೆ.']),
    P('guilt', ['Guilt', 'అపరాధ భావం', 'ಅಪರಾಧ ಭಾವ'], ['Heavy Stone', 'బరువైన రాయి', 'ಭಾರವಾದ ಕಲ್ಲು'], 'stone', ['Flowing River', 'ప్రవహించే నది', 'ಹರಿಯುವ ನದಿ'], 'river', '#38BDF8',
      ['You are holding on to something you wish had gone differently.', 'వేరేలా జరిగి ఉంటే బాగుండేదనుకునే ఒక విషయాన్ని మీరు పట్టుకుని ఉన్నారు.', 'ಬೇರೆಯಾಗಿ ಆಗಿದ್ದರೆ ಚೆನ್ನಾಗಿತ್ತು ಎನ್ನುವ ಒಂದು ವಿಷಯವನ್ನು ನೀವು ಹಿಡಿದಿದ್ದೀರಿ.'],
      ['Guilt shows that you care about doing right. Learn the lesson, repair what you can, then let the water carry the stone forward. A river does not stop for a stone; it flows around it.', 'అపరాధ భావం మీరు సరైనది చేయాలని పట్టించుకుంటారని చూపిస్తుంది. పాఠం నేర్చుకోండి, సరిదిద్దగలిగింది సరిదిద్దండి, తర్వాత రాయిని నీరు ముందుకు తీసుకెళ్ళనివ్వండి. రాయి కోసం నది ఆగదు; దాని చుట్టూ ప్రవహిస్తుంది.', 'ಅಪರಾಧ ಭಾವ ನೀವು ಸರಿಯಾದುದನ್ನು ಮಾಡಲು ಕಾಳಜಿ ವಹಿಸುತ್ತೀರಿ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಪಾಠ ಕಲಿಯಿರಿ, ಸರಿಪಡಿಸಬಹುದಾದ್ದನ್ನು ಸರಿಪಡಿಸಿ, ನಂತರ ಕಲ್ಲನ್ನು ನೀರು ಮುಂದೆ ಒಯ್ಯಲಿ. ಕಲ್ಲಿಗಾಗಿ ನದಿ ನಿಲ್ಲದು; ಅದರ ಸುತ್ತ ಹರಿಯುತ್ತದೆ.'],
      ['Write what you would do differently next time, and one sentence of forgiveness to yourself.', 'తదుపరి సారి ఏం భిన్నంగా చేస్తారో, మిమ్మల్ని మీరు క్షమించుకునే ఒక వాక్యం రాయండి.', 'ಮುಂದಿನ ಬಾರಿ ಏನು ಬೇರೆಯಾಗಿ ಮಾಡುತ್ತೀರಿ ಮತ್ತು ನಿಮ್ಮನ್ನು ಕ್ಷಮಿಸುವ ಒಂದು ವಾಕ್ಯ ಬರೆಯಿರಿ.'],
      ['Self-compassion lowers cortisol so the brain can learn from mistakes without staying in threat mode.', 'స్వీయ కరుణ కార్టిసాల్ తగ్గిస్తుంది, మెదడు ప్రమాద మోడ్‌లో ఉండకుండా తప్పుల నుండి నేర్చుకుంటుంది.', 'ಸ್ವ-ಕರುಣೆ ಕಾರ್ಟಿಸಾಲ್ ಇಳಿಸುತ್ತದೆ, ಮೆದುಳು ಅಪಾಯ ಮೋಡ್‌ನಲ್ಲಿರದೆ ತಪ್ಪಿನಿಂದ ಕಲಿಯುತ್ತದೆ.']),
    P('compare', ['Comparing myself', 'ఇతరులతో పోల్చుకోవడం', 'ಇತರರೊಂದಿಗೆ ಹೋಲಿಸಿಕೊಳ್ಳುವುದು'], ['Thorn', 'ముల్లు', 'ಮುಳ್ಳು'], 'thorn', ['Rose', 'గులాబీ', 'ಗುಲಾಬಿ'], 'rose', '#FB7185',
      ['Looking at other lives is making yours feel small.', 'ఇతరుల జీవితాలు చూస్తుంటే మీ జీవితం చిన్నదిగా అనిపిస్తోంది.', 'ಇತರರ ಬದುಕು ನೋಡಿದಾಗ ನಿಮ್ಮದು ಸಣ್ಣದಾಗಿ ಅನಿಸುತ್ತಿದೆ.'],
      ['Comparison measures your behind-the-scenes against someone else\'s highlights. Grow your own rose: compare yourself only with who you were yesterday. Your path has its own season.', 'పోలిక మీ తెర వెనుక జీవితాన్ని ఇతరుల హైలైట్స్‌తో కొలుస్తుంది. మీ సొంత గులాబీని పెంచండి: నిన్నటి మీతో మాత్రమే పోల్చుకోండి. మీ దారికి దాని సొంత కాలం ఉంది.', 'ಹೋಲಿಕೆ ನಿಮ್ಮ ತೆರೆಮರೆಯ ಬದುಕನ್ನು ಇತರರ ಹೈಲೈಟ್ಸ್‌ಗೆ ಅಳೆಯುತ್ತದೆ. ನಿಮ್ಮದೇ ಗುಲಾಬಿ ಬೆಳೆಸಿ: ನಿನ್ನೆಯ ನಿಮ್ಮೊಂದಿಗೆ ಮಾತ್ರ ಹೋಲಿಸಿ. ನಿಮ್ಮ ದಾರಿಗೆ ಅದರದೇ ಋತು ಇದೆ.'],
      ['Close social apps for 2 minutes and write one way you have grown this month.', '2 నిమిషాలు సోషల్ యాప్స్ మూసి, ఈ నెల మీరు ఎలా ఎదిగారో ఒక విషయం రాయండి.', '2 ನಿಮಿಷ ಸಾಮಾಜಿಕ ಆ್ಯಪ್ ಮುಚ್ಚಿ, ಈ ತಿಂಗಳು ನೀವು ಹೇಗೆ ಬೆಳೆದಿರಿ ಎಂಬ ಒಂದು ವಿಷಯ ಬರೆಯಿರಿ.'],
      ['Focusing on your own progress replaces social-threat signals with the brain\'s own reward signals.', 'మీ సొంత ప్రగతిపై దృష్టి సామాజిక-ప్రమాద సంకేతాల స్థానంలో మెదడు సొంత రివార్డ్ సంకేతాలను ఉంచుతుంది.', 'ನಿಮ್ಮ ಸ್ವಂತ ಪ್ರಗತಿಯ ಮೇಲೆ ಗಮನ ಸಾಮಾಜಿಕ-ಅಪಾಯ ಸಂಕೇತಗಳ ಬದಲು ಮೆದುಳಿನ ಸ್ವಂತ ಬಹುಮಾನ ಸಂಕೇತ ತರುತ್ತದೆ.']),
    P('overwhelm', ['Overwhelm', 'మోయలేనంత భారం', 'ತಾಳಲಾರದ ಭಾರ'], ['Avalanche', 'హిమపాతం', 'ಹಿಮಕುಸಿತ'], 'avalanche', ['Staircase', 'మెట్ల దారి', 'ಮೆಟ್ಟಿಲು ದಾರಿ'], 'stairs', '#C4B5FD',
      ['Everything feels like it is falling on you at once.', 'అన్నీ ఒకేసారి మీ మీద పడుతున్నట్టు అనిపిస్తోంది.', 'ಎಲ್ಲವೂ ಒಮ್ಮೆಲೇ ನಿಮ್ಮ ಮೇಲೆ ಬೀಳುತ್ತಿರುವಂತೆ ಅನಿಸುತ್ತಿದೆ.'],
      ['You do not have to climb the whole mountain today — only the next step. Write everything down, choose the one most important task, and break it into a step so small you cannot fail. Stairs are climbed one at a time.', 'ఈరోజు పర్వతం మొత్తం ఎక్కనక్కర్లేదు — తర్వాతి మెట్టు మాత్రమే. అన్నీ రాసి, అతి ముఖ్యమైన ఒక పని ఎంచుకుని, విఫలం కాలేనంత చిన్న అడుగుగా విడగొట్టండి. మెట్లు ఒక్కొక్కటిగానే ఎక్కుతాం.', 'ಇಂದು ಇಡೀ ಪರ್ವತ ಏರಬೇಕಿಲ್ಲ — ಮುಂದಿನ ಮೆಟ್ಟಿಲು ಮಾತ್ರ. ಎಲ್ಲವನ್ನೂ ಬರೆದು, ಅತಿ ಮುಖ್ಯವಾದ ಒಂದು ಕೆಲಸ ಆರಿಸಿ, ವಿಫಲವಾಗಲಾಗದಷ್ಟು ಸಣ್ಣ ಹೆಜ್ಜೆಯಾಗಿ ವಿಭಜಿಸಿ. ಮೆಟ್ಟಿಲು ಒಂದೊಂದಾಗಿಯೇ ಏರುತ್ತೇವೆ.'],
      ['List all tasks, star one, and do only its first 2-minute step now.', 'అన్ని పనులు రాసి, ఒక్కదానికి నక్షత్రం పెట్టి, దాని మొదటి 2 నిమిషాల అడుగు మాత్రమే ఇప్పుడు చేయండి.', 'ಎಲ್ಲಾ ಕೆಲಸ ಬರೆದು, ಒಂದಕ್ಕೆ ನಕ್ಷತ್ರ ಹಾಕಿ, ಅದರ ಮೊದಲ 2 ನಿಮಿಷದ ಹೆಜ್ಜೆ ಮಾತ್ರ ಈಗ ಮಾಡಿ.'],
      ['Small steps lower cognitive load and give the brain quick dopamine wins.', 'చిన్న అడుగులు మెదడు భారాన్ని తగ్గించి, త్వరిత డోపమైన్ విజయాలు ఇస్తాయి.', 'ಸಣ್ಣ ಹೆಜ್ಜೆ ಮೆದುಳಿನ ಹೊರೆ ಇಳಿಸಿ, ತ್ವರಿತ ಡೋಪಮೈನ್ ಗೆಲುವು ನೀಡುತ್ತವೆ.']),
    P('numb', ['Numb or empty', 'మొద్దుబారినట్టు / ఖాళీగా', 'ಜಡವಾದಂತೆ / ಖಾಲಿಯಾಗಿ'], ['Frozen Lake', 'గడ్డకట్టిన సరస్సు', 'ಹೆಪ್ಪುಗಟ್ಟಿದ ಸರೋವರ'], 'frozen', ['Spring Sprout', 'వసంత మొలక', 'ವಸಂತದ ಮೊಳಕೆ'], 'sprout', '#86EFAC',
      ['You feel empty or flat, as if your feelings went quiet.', 'భావాలు నిశ్శబ్దమైపోయినట్టు, ఖాళీగా అనిపిస్తోంది.', 'ಭಾವನೆಗಳು ಮೌನವಾದಂತೆ, ಖಾಲಿಯಾಗಿ ಅನಿಸುತ್ತಿದೆ.'],
      ['Numbness is often the mind protecting you after too much. Warm yourself gently back to feeling: small sensations, small pleasures, small movement. Under frozen ground, a sprout is still alive.', 'మొద్దుబారడం తరచు అతి భారం తర్వాత మనసు మిమ్మల్ని కాపాడటం. మెల్లగా భావాల వైపు వెచ్చదనం తెచ్చుకోండి: చిన్న స్పర్శలు, చిన్న ఆనందాలు, చిన్న కదలికలు. గడ్డకట్టిన నేల కింద కూడా మొలక బతికే ఉంటుంది.', 'ಜಡತೆ ಆಗಾಗ ಅತಿ ಭಾರದ ನಂತರ ಮನಸ್ಸು ನಿಮ್ಮನ್ನು ಕಾಪಾಡುವುದು. ಮೃದುವಾಗಿ ಭಾವನೆಗೆ ಮರಳಿ ಬೆಚ್ಚಗಾಗಿ: ಸಣ್ಣ ಸ್ಪರ್ಶ, ಸಣ್ಣ ಸಂತೋಷ, ಸಣ್ಣ ಚಲನೆ. ಹೆಪ್ಪುಗಟ್ಟಿದ ನೆಲದ ಕೆಳಗೂ ಮೊಳಕೆ ಜೀವಂತವಾಗಿರುತ್ತದೆ.'],
      ['Hold something warm, play one song you once loved, and move your body for 2 minutes.', 'వెచ్చని వస్తువు పట్టుకోండి, ఒకప్పుడు ఇష్టమైన పాట పెట్టుకోండి, 2 నిమిషాలు శరీరాన్ని కదపండి.', 'ಬೆಚ್ಚಗಿನದನ್ನು ಹಿಡಿಯಿರಿ, ಹಿಂದೆ ಇಷ್ಟವಾದ ಒಂದು ಹಾಡು ಹಾಕಿ, 2 ನಿಮಿಷ ದೇಹ ಚಲಿಸಿ.'],
      ['Senses and gentle movement re-engage dopamine and reconnect the brain\'s feeling centres.', 'ఇంద్రియాలు, మెల్లని కదలిక డోపమైన్‌ను మళ్ళీ చురుకుపరిచి మెదడు భావ కేంద్రాలను తిరిగి కలుపుతాయి.', 'ಇಂದ್ರಿಯ ಮತ್ತು ಮೃದು ಚಲನೆ ಡೋಪಮೈನ್ ಮರುಸಕ್ರಿಯಗೊಳಿಸಿ ಮೆದುಳಿನ ಭಾವನಾ ಕೇಂದ್ರ ಮರುಜೋಡಿಸುತ್ತವೆ.']),
    P('shame', ['Shame', 'సిగ్గు / అవమాన భావం', 'ನಾಚಿಕೆ / ಅವಮಾನ ಭಾವ'], ['Closed Shell', 'మూసుకున్న ఆల్చిప్ప', 'ಮುಚ್ಚಿದ ಚಿಪ್ಪು'], 'shell', ['Pearl', 'ముత్యం', 'ಮುತ್ತು'], 'pearl', '#E0E7FF',
      ['Part of you wants to hide because you feel "not good".', '"నేను మంచివాడిని/మంచిదాన్ని కాదు" అనిపించి మీలో ఒక భాగం దాక్కోవాలనుకుంటోంది.', '"ನಾನು ಒಳ್ಳೆಯವನು/ಳು ಅಲ್ಲ" ಎನಿಸಿ ನಿಮ್ಮೊಳಗಿನ ಒಂದು ಭಾಗ ಅಡಗಲು ಬಯಸುತ್ತಿದೆ.'],
      ['Shame says "I am bad"; the truth is "I am a person who is growing". Speak to yourself as you would to a friend, and share it with one safe person. Pearls form inside shells from what once hurt.', 'సిగ్గు "నేను చెడ్డవాడిని" అంటుంది; నిజం "నేను ఎదుగుతున్న మనిషిని". స్నేహితుడితో మాట్లాడినట్టే మీతో మీరు మాట్లాడుకోండి, సురక్షితమైన ఒక వ్యక్తితో పంచుకోండి. ఒకప్పుడు బాధించినదాని నుండే ఆల్చిప్పలో ముత్యం ఏర్పడుతుంది.', 'ನಾಚಿಕೆ "ನಾನು ಕೆಟ್ಟವನು" ಎನ್ನುತ್ತದೆ; ಸತ್ಯ "ನಾನು ಬೆಳೆಯುತ್ತಿರುವ ಮನುಷ್ಯ". ಸ್ನೇಹಿತನೊಂದಿಗೆ ಮಾತನಾಡುವಂತೆ ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ, ಸುರಕ್ಷಿತ ಒಬ್ಬರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ. ಹಿಂದೆ ನೋವು ನೀಡಿದುದರಿಂದಲೇ ಚಿಪ್ಪಿನೊಳಗೆ ಮುತ್ತು ರೂಪುಗೊಳ್ಳುತ್ತದೆ.'],
      ['Put a hand on your chest and say slowly: "I am human, I am learning, I am worthy."', 'ఛాతీ మీద చేయి పెట్టి నెమ్మదిగా చెప్పండి: "నేను మనిషిని, నేర్చుకుంటున్నాను, నేను విలువైనవాడిని/విలువైనదాన్ని."', 'ಎದೆಯ ಮೇಲೆ ಕೈ ಇಟ್ಟು ನಿಧಾನವಾಗಿ ಹೇಳಿ: "ನಾನು ಮನುಷ್ಯ, ಕಲಿಯುತ್ತಿದ್ದೇನೆ, ನಾನು ಯೋಗ್ಯ."'],
      ['Self-kindness activates the brain\'s care system and calms the threat response tied to shame.', 'స్వీయ దయ మెదడు సంరక్షణ వ్యవస్థను చురుకుపరిచి, సిగ్గుతో ముడిపడిన ప్రమాద స్పందనను శాంతపరుస్తుంది.', 'ಸ್ವ-ದಯೆ ಮೆದುಳಿನ ಆರೈಕೆ ವ್ಯವಸ್ಥೆ ಸಕ್ರಿಯಗೊಳಿಸಿ, ನಾಚಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ ಅಪಾಯ ಪ್ರತಿಕ್ರಿಯೆ ಶಾಂತಗೊಳಿಸುತ್ತದೆ.'])
  ];
  window.NL_WHO_PAIRS = PAIRS;

  /* ---------- questions & coded rules ---------- */
  const HEAVY = [
    ['work', ['Work or studies', 'పని లేదా చదువు', 'ಕೆಲಸ ಅಥವಾ ಓದು'], { over: 1, overwhelm: 1, tired: 1 }, ['Around work or studies, protect one focused hour and let "good enough" be enough today.', 'పని/చదువు విషయంలో, ఒక ఏకాగ్ర గంటను కాపాడుకోండి; ఈరోజు "సరిపోతుంది" అనేది సరిపోనివ్వండి.', 'ಕೆಲಸ/ಓದಿನ ವಿಷಯದಲ್ಲಿ, ಒಂದು ಏಕಾಗ್ರ ಗಂಟೆ ಕಾಪಾಡಿ; ಇಂದು "ಸಾಕು" ಎಂಬುದು ಸಾಕಾಗಲಿ.']],
    ['rel', ['A relationship', 'ఒక సంబంధం', 'ಒಂದು ಸಂಬಂಧ'], { lonely: 1, anger: 1, sad: 1 }, ['With the relationship, speak from "I feel…" rather than "you always…", when you are calm.', 'ఆ సంబంధంలో, ప్రశాంతంగా ఉన్నప్పుడు "నువ్వు ఎప్పుడూ…" కాకుండా "నాకు … అనిపిస్తోంది" అని మాట్లాడండి.', 'ಆ ಸಂಬಂಧದಲ್ಲಿ, ಶಾಂತವಾಗಿದ್ದಾಗ "ನೀನು ಯಾವಾಗಲೂ…" ಬದಲು "ನನಗೆ … ಅನಿಸುತ್ತದೆ" ಎಂದು ಮಾತನಾಡಿ.']],
    ['body', ['My body or health', 'నా శరీరం / ఆరోగ్యం', 'ನನ್ನ ದೇಹ / ಆರೋಗ್ಯ'], { tired: 1, fear: 1, anx: 1 }, ['For your body, be patient: rest, water and your doctor\'s plan are part of rising too.', 'శరీరం విషయంలో ఓపిక పట్టండి: విశ్రాంతి, నీరు, డాక్టర్ ప్లాన్ కూడా ఎదుగుదలలో భాగమే.', 'ದೇಹದ ವಿಷಯದಲ್ಲಿ ತಾಳ್ಮೆ ಇರಲಿ: ವಿಶ್ರಾಂತಿ, ನೀರು, ವೈದ್ಯರ ಯೋಜನೆಯೂ ಏಳಿಗೆಯ ಭಾಗವೇ.']],
    ['future', ['The future', 'భవిష్యత్తు', 'ಭವಿಷ್ಯ'], { fear: 1, anx: 1, over: 1 }, ['About the future: you only need to prepare for the next step, not every possible tomorrow.', 'భవిష్యత్తు గురించి: ప్రతి రేపటికీ కాదు, తర్వాతి అడుగుకు మాత్రమే సిద్ధమైతే చాలు.', 'ಭವಿಷ್ಯದ ಬಗ್ಗೆ: ಪ್ರತಿ ನಾಳೆಗೂ ಅಲ್ಲ, ಮುಂದಿನ ಹೆಜ್ಜೆಗೆ ಮಾತ್ರ ಸಿದ್ಧರಾದರೆ ಸಾಕು.']],
    ['past', ['Something from the past', 'గతంలోని ఒక విషయం', 'ಹಿಂದಿನ ಒಂದು ವಿಷಯ'], { guilt: 1, sad: 1, shame: 1 }, ['About the past: it shaped you, but it does not get to decide who you become next.', 'గతం గురించి: అది మిమ్మల్ని తీర్చిదిద్దింది, కానీ మీరు తర్వాత ఎవరవుతారో అది నిర్ణయించదు.', 'ಹಿಂದಿನ ಬಗ್ಗೆ: ಅದು ನಿಮ್ಮನ್ನು ರೂಪಿಸಿತು, ಆದರೆ ಮುಂದೆ ನೀವು ಯಾರಾಗುತ್ತೀರಿ ಎಂದು ಅದು ನಿರ್ಧರಿಸದು.']],
    ['self', ['How I see myself', 'నన్ను నేను చూసుకునే విధానం', 'ನನ್ನನ್ನು ನಾನು ನೋಡುವ ರೀತಿ'], { doubt: 1, shame: 1, compare: 1 }, ['About how you see yourself: you are allowed to be a work in progress and still be worthy.', 'మిమ్మల్ని మీరు చూసుకునే విధానం: ఇంకా తయారవుతూనే విలువైనవారిగా ఉండే హక్కు మీకుంది.', 'ನಿಮ್ಮನ್ನು ನೋಡುವ ರೀತಿ: ಇನ್ನೂ ರೂಪುಗೊಳ್ಳುತ್ತಲೇ ಯೋಗ್ಯರಾಗಿರಲು ನಿಮಗೆ ಹಕ್ಕಿದೆ.']],
    ['many', ['Too many things at once', 'ఒకేసారి చాలా విషయాలు', 'ಒಮ್ಮೆಲೇ ಹಲವು ವಿಷಯ'], { overwhelm: 2, anx: 1 }, ['With so much at once, it is okay to put some things down today on purpose.', 'ఒకేసారి ఇంత ఉన్నప్పుడు, ఈరోజు కొన్నిటిని కావాలనే పక్కన పెట్టడం పర్వాలేదు.', 'ಒಮ್ಮೆಲೇ ಇಷ್ಟಿರುವಾಗ, ಇಂದು ಕೆಲವನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಬದಿಗಿಡುವುದು ಸರಿ.']],
    ['none', ['Nothing specific', 'ప్రత్యేకంగా ఏమీ లేదు', 'ನಿರ್ದಿಷ್ಟವಾಗಿ ಏನೂ ಇಲ್ಲ'], { numb: 1, stuck: 1 }, ['Even without a clear reason, your feeling is real and worth caring for.', 'స్పష్టమైన కారణం లేకపోయినా, మీ భావన నిజమైనదే, జాగ్రత్తకు అర్హమైనదే.', 'ಸ್ಪಷ್ಟ ಕಾರಣವಿಲ್ಲದಿದ್ದರೂ, ನಿಮ್ಮ ಭಾವನೆ ನಿಜ ಮತ್ತು ಕಾಳಜಿಗೆ ಅರ್ಹ.']]
  ];
  const TOWARD = [
    ['calm', ['Calm', 'ప్రశాంతత', 'ಶಾಂತಿ'], ['anx', 'anger', 'over']], ['courage', ['Courage', 'ధైర్యం', 'ಧೈರ್ಯ'], ['fear', 'doubt']],
    ['clarity', ['Clarity', 'స్పష్టత', 'ಸ್ಪಷ್ಟತೆ'], ['over', 'stuck']], ['connection', ['Connection', 'అనుబంధం', 'ಸಂಪರ್ಕ'], ['lonely', 'shame']],
    ['energy', ['Energy', 'శక్తి', 'ಶಕ್ತಿ'], ['tired', 'numb']], ['worth', ['Self-worth', 'ఆత్మ విలువ', 'ಆತ್ಮ ಮೌಲ್ಯ'], ['doubt', 'compare', 'shame']],
    ['progress', ['Progress', 'ప్రగతి', 'ಪ್ರಗತಿ'], ['stuck', 'overwhelm']], ['peace', ['Peace with what happened', 'జరిగినదానితో శాంతి', 'ನಡೆದುದರೊಂದಿಗೆ ಶಾಂತಿ'], ['guilt', 'sad', 'anger']]
  ];
  /* deterministic scoring: loudest emotion +3, heavy area +1/+2, direction +1; ties keep the chosen emotion */
  function decide(a) {
    const sc = {}; PAIRS.forEach(p => sc[p.id] = 0);
    sc[a.emo] += 3;
    const h = HEAVY.find(x => x[0] === a.heavy); if (h) Object.keys(h[2]).forEach(k => sc[k] += h[2][k]);
    const w = TOWARD.find(x => x[0] === a.toward); if (w) w[2].forEach(k => sc[k] += 1);
    let best = a.emo; Object.keys(sc).forEach(k => { if (sc[k] > sc[best]) best = k; });
    return PAIRS.find(p => p.id === best);
  }
  const TIER = [
    ['Go gently — a light touch is enough today.', 'మెల్లగా వెళ్ళండి — ఈరోజు తేలికపాటి అడుగు చాలు.', 'ಮೃದುವಾಗಿ ಸಾಗಿ — ಇಂದು ಹಗುರವಾದ ಹೆಜ್ಜೆ ಸಾಕು.'],
    ['This is real weight. Do the step, then do it once more later today.', 'ఇది నిజమైన బరువు. ఈ అడుగు వేయండి, ఈరోజు తర్వాత మరోసారి వేయండి.', 'ಇದು ನಿಜವಾದ ಭಾರ. ಈ ಹೆಜ್ಜೆ ಇಡಿ, ಇಂದು ನಂತರ ಮತ್ತೊಮ್ಮೆ ಇಡಿ.'],
    ['This is very strong right now. Be extra kind to yourself, and let someone you trust know how you feel.', 'ఇది ఇప్పుడు చాలా బలంగా ఉంది. మీ పట్ల మరింత దయగా ఉండండి, మీరు నమ్మే వ్యక్తికి మీ భావన చెప్పండి.', 'ಇದು ಈಗ ತುಂಬಾ ತೀವ್ರವಾಗಿದೆ. ನಿಮ್ಮ ಬಗ್ಗೆ ಹೆಚ್ಚು ದಯೆ ತೋರಿ, ನಂಬುವವರಿಗೆ ನಿಮ್ಮ ಭಾವನೆ ತಿಳಿಸಿ.']
  ];
  const SAFE = ['If this heaviness stays for weeks, or you have thoughts of harming yourself, please talk to someone now — Tele-MANAS 14416 (free, 24×7) or 112.', 'ఈ భారం వారాల తరబడి ఉంటే, లేదా మీకు హాని చేసుకోవాలనే ఆలోచనలు వస్తే, దయచేసి ఇప్పుడే ఎవరితోనైనా మాట్లాడండి — టెలి-మానస్ 14416 (ఉచితం, 24×7) లేదా 112.', 'ಈ ಭಾರ ವಾರಗಟ್ಟಲೆ ಇದ್ದರೆ, ಅಥವಾ ನಿಮಗೆ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಯೋಚನೆ ಬಂದರೆ, ದಯವಿಟ್ಟು ಈಗಲೇ ಯಾರೊಂದಿಗಾದರೂ ಮಾತನಾಡಿ — ಟೆಲಿ-ಮಾನಸ್ 14416 (ಉಚಿತ, 24×7) ಅಥವಾ 112.'];
  const U = {
    title: ['Who You Are', 'మీరు ఎవరు', 'ನೀವು ಯಾರು'],
    sub: ['A quiet minute with yourself.', 'మీతో మీరు ఒక నిశ్శబ్ద నిమిషం.', 'ನಿಮ್ಮೊಂದಿಗೆ ಒಂದು ಶಾಂತ ನಿಮಿಷ.'],
    begin: ['Begin', 'ప్రారంభించండి', 'ಆರಂಭಿಸಿ'],
    q1: ['What feels heavy right now?', 'ఇప్పుడు ఏది బరువుగా అనిపిస్తోంది?', 'ಈಗ ಯಾವುದು ಭಾರವಾಗಿ ಅನಿಸುತ್ತಿದೆ?'],
    q2: ['Which feeling is loudest?', 'ఏ భావన అత్యంత గట్టిగా ఉంది?', 'ಯಾವ ಭಾವನೆ ಅತ್ಯಂತ ಜೋರಾಗಿದೆ?'],
    q3: ['How strong is it?', 'అది ఎంత బలంగా ఉంది?', 'ಅದು ಎಷ್ಟು ತೀವ್ರವಾಗಿದೆ?'],
    q4: ['What do you want to move toward?', 'మీరు దేని వైపు వెళ్ళాలనుకుంటున్నారు?', 'ನೀವು ಯಾವುದರ ಕಡೆಗೆ ಸಾಗಲು ಬಯಸುತ್ತೀರಿ?'],
    soft: ['barely', 'కొద్దిగా', 'ಸ್ವಲ್ಪ'], hard: ['very strong', 'చాలా బలంగా', 'ತುಂಬಾ ತೀವ್ರ'],
    now: ['Your state now', 'ఇప్పటి మీ స్థితి', 'ಈಗಿನ ನಿಮ್ಮ ಸ್ಥಿತಿ'], tap: ['Tap to transform', 'మార్చడానికి నొక్కండి', 'ಪರಿವರ್ತಿಸಲು ಒತ್ತಿರಿ'],
    toward: ['Moving toward', 'దిశ', 'ದಿಕ್ಕು'],
    ans: ['Your answer — how to rise & grow today', 'మీ సమాధానం — ఈరోజు ఎలా ఎదగాలి', 'ನಿಮ್ಮ ಉತ್ತರ — ಇಂದು ಹೇಗೆ ಏಳಬೇಕು, ಬೆಳೆಯಬೇಕು'],
    step: ['One small step right now', 'ఇప్పుడే ఒక చిన్న అడుగు', 'ಈಗಲೇ ಒಂದು ಸಣ್ಣ ಹೆಜ್ಜೆ'],
    brain: ['Brain note', 'మెదడు గమనిక', 'ಮೆದುಳಿನ ಟಿಪ್ಪಣಿ'],
    save: ["Save today's shift", 'ఈరోజు మార్పును సేవ్ చేయండి', 'ಇಂದಿನ ಬದಲಾವಣೆ ಉಳಿಸಿ'], saved: ['Saved quietly', 'నిశ్శబ్దంగా సేవ్ అయింది', 'ಮೌನವಾಗಿ ಉಳಿಸಲಾಗಿದೆ'],
    again: ['Begin again', 'మళ్ళీ మొదలు', 'ಮತ್ತೆ ಆರಂಭಿಸಿ'], journal: ['Journal', 'జర్నల్', 'ಜರ್ನಲ್'], close: ['Close', 'మూసివేయి', 'ಮುಚ್ಚಿ'],
    empty: ['No shifts saved yet.', 'ఇంకా మార్పులు సేవ్ కాలేదు.', 'ಇನ್ನೂ ಬದಲಾವಣೆ ಉಳಿಸಿಲ್ಲ.'],
    softer: ['Softer words (online)', 'మృదువైన మాటలు (ఆన్‌లైన్)', 'ಮೃದು ಪದಗಳು (ಆನ್‌ಲೈನ್)'], offline: ['Offline — the coded words above are complete.', 'ఆఫ్‌లైన్ — పైన ఉన్న కోడెడ్ మాటలు పూర్తిగా సరిపోతాయి.', 'ಆಫ್‌ಲೈನ್ — ಮೇಲಿನ ಕೋಡೆಡ್ ಪದಗಳು ಸಂಪೂರ್ಣ.'],
    disc: ['For reflection & learning — not a medical diagnosis.', 'ప్రతిబింబం & అభ్యాసం కోసం — వైద్య నిర్ధారణ కాదు.', 'ಆತ್ಮಾವಲೋಕನ ಮತ್ತು ಕಲಿಕೆಗೆ — ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.'],
    back: ['Back', 'వెనక్కి', 'ಹಿಂದೆ']
  };
  const u = k => L(U[k]);

  /* ---------- styles ---------- */
  const css = document.createElement('style');
  css.textContent = `
.zen{position:fixed;inset:0;z-index:60;background:radial-gradient(ellipse at 50% 38%,#0d1030 0%,#05061a 55%,#020210 100%);color:#E8ECFF;overflow-y:auto;-webkit-overflow-scrolling:touch}
.zen .zin{min-height:100%;max-width:560px;margin:0 auto;padding:72px 22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:18px}
.zen .zback{position:fixed;top:14px;left:14px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:#A3ACD1;display:grid;place-items:center;z-index:2}
.zen .zback svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2}
.zen .zq{font-family:var(--h);font-size:clamp(22px,5.2vw,30px);font-weight:600;line-height:1.3;max-width:440px;animation:zfade .7s ease both}
.zen .zsub{color:#8790b8;font-size:14px}
.zen .zopts{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:480px;animation:zfade .9s ease both}
.zen .zo{min-height:44px;padding:10px 16px;border-radius:999px;border:1px solid rgba(167,139,250,.22);background:rgba(255,255,255,.025);color:#D8DCF5;font-size:15px;transition:all .25s}
.zen .zo:hover,.zen .zo:focus-visible{border-color:rgba(167,139,250,.7);background:rgba(139,92,246,.12)}
.zen .zdots{display:flex;gap:6px}.zen .zdots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.14)}.zen .zdots i.on{background:#A78BFA;box-shadow:0 0 8px #A78BFA}
.zen .zint{display:flex;gap:14px;align-items:center}
.zen .zint button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(167,139,250,.3);background:transparent;display:grid;place-items:center}
.zen .zint button i{display:block;border-radius:50%;background:#A78BFA;box-shadow:0 0 14px #A78BFA}
.zen .zlbl{display:flex;justify-content:space-between;width:280px;color:#7f88ad;font-size:12px}
.zen .zstage{position:relative;width:300px;height:230px;margin:6px auto 0}
.zen .zem{position:absolute;display:grid;place-items:center;border-radius:50%;transition:left 1.2s cubic-bezier(.6,.05,.2,1),top 1.2s cubic-bezier(.6,.05,.2,1),width 1.2s cubic-bezier(.6,.05,.2,1),height 1.2s cubic-bezier(.6,.05,.2,1),opacity 1s ease,transform 1.2s ease,filter 1s ease}
.zen .zem svg{width:78%;height:78%}
.zen .zst{left:18px;top:30px;width:160px;height:160px;color:#9aa3c7;filter:drop-shadow(0 0 10px rgba(154,163,199,.45));background:radial-gradient(circle,rgba(120,120,170,.12),transparent 70%)}
.zen .zso{left:196px;top:68px;width:88px;height:88px;color:var(--zc);filter:drop-shadow(0 0 12px var(--zc));background:radial-gradient(circle,color-mix(in srgb,var(--zc) 18%,transparent),transparent 70%);border:1px solid color-mix(in srgb,var(--zc) 40%,transparent);animation:zpulse 2.6s ease-in-out infinite;cursor:pointer}
.zen .zstage.done .zst{opacity:0;transform:scale(.3) rotate(-25deg);filter:blur(6px);left:75px;top:35px}
.zen .zstage.done .zso{left:60px;top:15px;width:180px;height:180px;border-color:transparent;animation:zglow 3s ease-in-out infinite 1.2s;cursor:default}
.zen .zring{position:absolute;left:150px;top:105px;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;border:2px solid var(--zc);opacity:0;pointer-events:none}
.zen .zstage.done .zring{animation:zring 1.4s ease-out .5s both}
.zen .zp{position:absolute;left:150px;top:105px;width:5px;height:5px;border-radius:50%;background:var(--zc);box-shadow:0 0 8px var(--zc);opacity:0;pointer-events:none}
.zen .zstage.done .zp{animation:zspark 1.6s ease-out both}
.zen .zname{font-family:var(--h);font-size:20px;font-weight:600;letter-spacing:.3px}
.zen .zmir{color:#b7bede;font-size:16px;line-height:1.55;max-width:420px;font-style:italic}
.zen .zhint{color:var(--zc);font-size:13px;letter-spacing:.4px;opacity:.85}
.zen .zrev{display:none;flex-direction:column;gap:16px;max-width:460px;text-align:left;width:100%}
.zen .zrev.on{display:flex;animation:zfade 1s ease .9s both}
.zen .zblk h3{font-size:12px;text-transform:uppercase;letter-spacing:1.2px;color:var(--zc);margin:0 0 6px;font-weight:600}
.zen .zblk p{margin:0;font-size:16px;line-height:1.65;color:#E3E7FB}
.zen .zblk.small p{font-size:14px;color:#a9b1d6}
.zen .zline{height:1px;background:linear-gradient(90deg,transparent,rgba(167,139,250,.25),transparent)}
.zen .zlink{background:none;border:0;color:#8790b8;font-size:14px;padding:10px 12px;min-height:44px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(135,144,184,.35)}
.zen .zlink.main{color:var(--zc);text-decoration:none;border:1px solid color-mix(in srgb,var(--zc) 40%,transparent);border-radius:999px;padding:10px 20px}
.zen .zfoot{margin-top:auto;padding-top:24px;text-align:center;font-size:11px;color:#5b6390}
.zen .zj{width:100%;max-width:420px;text-align:left}
.zen .zj div{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.05);font-size:15px}
.zen .zj span{color:#7f88ad;font-size:13px;white-space:nowrap}
@keyframes zfade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes zpulse{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--zc) 35%,transparent)}50%{box-shadow:0 0 0 10px color-mix(in srgb,var(--zc) 0%,transparent),0 0 30px color-mix(in srgb,var(--zc) 30%,transparent)}}
@keyframes zglow{0%,100%{filter:drop-shadow(0 0 12px var(--zc))}50%{filter:drop-shadow(0 0 26px var(--zc))}}
@keyframes zring{0%{opacity:.9;width:10px;height:10px;margin:-5px 0 0 -5px}100%{opacity:0;width:300px;height:300px;margin:-150px 0 0 -150px}}
@keyframes zspark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}

.zen .still .zp,.zen .still .zring{display:none}.zen .zstage.still .zem{transition:none}.zen .zrev.still{animation:none}
@media (prefers-reduced-motion: reduce){.zen *{animation:none!important;transition:none!important}}
@media (min-width:900px){.zen .zstage{transform:scale(1.15);margin:22px auto 18px}}`;
  document.head.appendChild(css);

  /* ---------- view ---------- */
  let W = { step: 0, a: {}, done: false, saved: false, jr: false, ai: '' };
  const back = '<button class="zback" data-a="back" aria-label="' + esc(u('back')) + '"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></button>';
  const dots = n => '<div class="zdots" aria-hidden="true">' + [1, 2, 3, 4].map(i => '<i class="' + (i <= n ? 'on' : '') + '"></i>').join('') + '</div>';
  const opt = (k, v, label) => '<button class="zo" data-a="whoA" data-k="' + k + '" data-v="' + v + '">' + esc(label) + '</button>';
  function journal() {
    const J = ((N.S.whoami || {})[pid()] || []).slice().reverse();
    return '<div class="zq" style="font-size:22px">' + esc(u('journal')) + '</div><div class="zj">' + (J.length ? J.slice(0, 60).map(j => { const p = PAIRS.find(x => x.id === j.st) || PAIRS[0]; return '<div><b>' + esc(L(p.st)) + ' → ' + esc(L(p.so)) + '</b><span>' + esc(N.fmt(j.at)) + '</span></div>'; }).join('') : '<p class="zsub">' + esc(u('empty')) + '</p>') + '</div><button class="zlink" data-a="whoJ">' + esc(u('close')) + '</button>';
  }
  V.whoami = () => {
    let body;
    if (W.jr) body = journal();
    else if (W.step === 0) body = '<div class="zq" style="font-size:clamp(28px,7vw,40px)">' + esc(u('title')) + '</div><p class="zsub">' + esc(u('sub')) + '</p><button class="zlink main" style="--zc:#A78BFA" data-a="whoGo">' + esc(u('begin')) + '</button>';
    else if (W.step === 1) body = dots(1) + '<div class="zq">' + esc(u('q1')) + '</div><div class="zopts">' + HEAVY.map(h => opt('heavy', h[0], L(h[1]))).join('') + '</div>';
    else if (W.step === 2) body = dots(2) + '<div class="zq">' + esc(u('q2')) + '</div><div class="zopts">' + PAIRS.map(p => opt('emo', p.id, L(p.emo))).join('') + '</div>';
    else if (W.step === 3) body = dots(3) + '<div class="zq">' + esc(u('q3')) + '</div><div class="zint">' + [1, 2, 3, 4, 5].map(i => '<button data-a="whoA" data-k="int" data-v="' + i + '" aria-label="' + i + ' / 5"><i style="width:' + (6 + i * 4) + 'px;height:' + (6 + i * 4) + 'px;opacity:' + (0.35 + i * 0.13) + '"></i></button>').join('') + '</div><div class="zlbl"><span>' + esc(u('soft')) + '</span><span>' + esc(u('hard')) + '</span></div>';
    else if (W.step === 4) body = dots(4) + '<div class="zq">' + esc(u('q4')) + '</div><div class="zopts">' + TOWARD.map(x => opt('toward', x[0], L(x[1]))).join('') + '</div>';
    else {
      const p = decide(W.a), h = HEAVY.find(x => x[0] === W.a.heavy), w = TOWARD.find(x => x[0] === W.a.toward), i = +W.a.int || 3;
      const tier = TIER[i <= 2 ? 0 : i <= 4 ? 1 : 2], safe = i >= 4 && ['sad', 'numb', 'shame', 'lonely', 'guilt'].includes(p.id);
      const sparks = Array.from({ length: 14 }, (_, k) => { const a = k / 14 * 6.283, r = 90 + (k % 3) * 25; return '<i class="zp" style="--dx:' + Math.round(Math.cos(a) * r) + 'px;--dy:' + Math.round(Math.sin(a) * r) + 'px;animation-delay:' + (0.45 + (k % 4) * 0.06).toFixed(2) + 's"></i>'; }).join('');
      body = '<div style="--zc:' + p.col + ';display:contents"><div class="zsub" style="letter-spacing:1px;text-transform:uppercase;font-size:11px">' + esc(W.done ? u('toward') + ' · ' + L(w ? w[1] : ['', '', '']) : u('now')) + '</div>' +
        '<div class="zstage' + (W.done ? ' done still' : '') + '" id="zstage" style="--zc:' + p.col + '"><div class="zem zst" aria-label="' + esc(L(p.st)) + '">' + svg(p.stG) + '</div><button class="zem zso" data-a="whoT" aria-label="' + esc(L(p.so) + ' — ' + u('tap')) + '">' + svg(p.soG) + '</button><i class="zring"></i>' + sparks + '</div>' +
        '<div class="zname" id="zname">' + esc(W.done ? L(p.so) : L(p.st)) + '</div>' +
        (W.done ? '' : '<p class="zmir" id="zmir">' + esc(L(p.mirror)) + '</p><div class="zhint" id="zhint">' + esc(L(p.so)) + ' · ' + esc(u('tap')) + '</div>') +
        '<div class="zrev' + (W.done ? ' on still' : '') + '" id="zrev" style="--zc:' + p.col + '">' +
          '<div class="zblk"><h3>' + esc(u('ans')) + '</h3><p>' + esc(L(p.ans)) + (h ? ' ' + esc(L(h[3])) : '') + '</p></div><div class="zline"></div>' +
          '<div class="zblk"><h3>' + esc(u('step')) + '</h3><p>' + esc(L(p.step)) + '</p><p style="font-size:14px;color:#a9b1d6;margin-top:6px">' + esc(L(tier)) + '</p></div><div class="zline"></div>' +
          '<div class="zblk small"><h3>' + esc(u('brain')) + '</h3><p>' + esc(L(p.brain)) + '</p></div>' +
          (safe ? '<div class="zblk small"><p>' + esc(L(SAFE)) + '</p></div>' : '') +
          (W.ai ? '<div class="zblk small"><p>' + esc(W.ai) + '</p></div>' : '') +
          '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-top:6px"><button class="zlink main" data-a="whoSave"' + (W.saved ? ' disabled style="opacity:.6"' : '') + '>' + esc(W.saved ? u('saved') : u('save')) + '</button><button class="zlink" data-a="whoAI">' + esc(u('softer')) + '</button><button class="zlink" data-a="whoGo">' + esc(u('again')) + '</button><button class="zlink" data-a="whoJ">' + esc(u('journal')) + '</button></div>' +
        '</div></div>';
    }
    const jl = (!W.jr && W.step === 0) ? '<button class="zlink" data-a="whoJ">' + esc(u('journal')) + '</button>' : '';
    return '<div class="zen" role="dialog" aria-label="' + esc(u('title')) + '">' + back + '<div class="zin"><div style="flex:1"></div>' + body + jl + '<div class="zfoot">' + esc(u('disc')) + '</div></div></div>';
  };
  AFTER.whoami = () => { const z = document.querySelector('.zen'); if (z) z.scrollTop = 0; };
  A.whoGo = () => { W = { step: 1, a: {}, done: false, saved: false, jr: false, ai: '' }; N.render(); };
  A.whoA = d => { W.a[d.k] = d.v; W.step++; N.render(); };
  A.whoJ = () => { W.jr = !W.jr; N.render(); };
  A.whoT = () => {
    if (W.done) return; W.done = true;
    const st = $('#zstage'); if (st) st.classList.add('done');
    const m = $('#zmir'), h = $('#zhint'); [m, h].forEach(e => { if (e) { e.style.transition = 'opacity .6s'; e.style.opacity = '0'; } });
    setTimeout(() => { const p = decide(W.a), nm = $('#zname'); if (nm) { nm.style.opacity = 0; setTimeout(() => { nm.textContent = L(p.so); nm.style.transition = 'opacity .6s'; nm.style.opacity = 1; }, 150); } [m, h].forEach(e => e && e.remove()); const r = $('#zrev'); if (r) r.classList.add('on'); const w = TOWARD.find(x => x[0] === W.a.toward), zs = $('#zsubt'); if (zs && w) zs.textContent = u('toward') + ' · ' + L(w[1]); }, 700);
  };
  A.whoSave = () => { if (W.saved) return; const p = decide(W.a); N.S.whoami = N.S.whoami || {}; (N.S.whoami[pid()] = N.S.whoami[pid()] || []).push({ at: new Date().toISOString(), st: p.id, emo: W.a.emo, heavy: W.a.heavy, int: +W.a.int || 3, toward: W.a.toward }); N.save(); W.saved = true; N.render(); };
  A.whoAI = async () => {
    const p = decide(W.a); N.toast('…');
    const q = 'Rewrite this self-reflection guidance in 3 short, gentle sentences. Do not diagnose or add medical advice. State: ' + L(p.st) + ' → ' + L(p.so) + '. Guidance: ' + L(p.ans) + ' Step: ' + L(p.step);
    let r = null; try { r = await N.askAI(q); } catch (e) {}
    if (r) { W.ai = String(r).replace(/[*#_]/g, '').slice(0, 900); N.render(); } else N.toast(u('offline'));
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.zen')) N.back(); });

  window.NL_HOME = window.NL_HOME || [];
  window.NL_HOME.unshift(() => [['whoami', L(U.title), L(['State → symbol → growth', 'స్థితి → చిహ్నం → ఎదుగుదల', 'ಸ್ಥಿತಿ → ಚಿಹ್ನೆ → ಬೆಳವಣಿಗೆ'])]]);
})();
