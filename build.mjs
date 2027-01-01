import { createHash } from 'node:crypto';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mathNotes } from './math-notes.mjs';
import { writeupContent } from './writeup-content.mjs';
import { clearPathTranscript, eolwallTranscript } from './demo-transcripts.mjs';

async function version(file) {
  const content = await readFile(join('docs/assets', file), 'utf8');
  return createHash('sha256').update(content.replaceAll('\r\n', '\n')).digest('hex').slice(0, 10);
}
const stylesheetVersion = await version('site.css');
const launchVersion = await version('artemis-launch.js');
const printVersion = await version('print.js');
const noteSearchVersion = await version('note-search.js');
const transcriptVersion = await version('transcript.js');

const authorName = 'Manas Agarwal';
const linkedin = 'https://www.linkedin.com/in/magarwal97/';
const github = 'https://github.com/lostden';
const orcidId = '0009-0008-1841-3619';
const orcid = 'https://orcid.org/' + orcidId;
const mileSplit = 'https://tx.milesplit.com/athletes/15051360-manas-agarwal';
const siteUrl = 'https://manasagarwal.me/';
const portrait = { image: 'manas-portrait.jpg', alt: 'Manas Agarwal standing by the waterfront' };
const email = 'magarwal97@collin.edu';
const collinEducation = 'Associate of Science, expected 2028';
const linkedinHonors = linkedin + 'details/honors/';
const post = id => 'https://www.linkedin.com/feed/update/urn:li:activity:' + id + '/';
const olympiad = 'https://nsucrypto.nsu.ru/archive/2026/total_results/round/1/section/1/#data';
const lynx = 'https://cms.math.ca/competitions/clmc/clmc2026/awards/';
const nasa = 'https://www.spaceappschallenge.org/2026/awards/global-nominees/';
const hullo = 'https://sayhullo.netlify.app/';
const shady = 'https://getshady.netlify.app/';
const shadyCaseStudy = shady + 'case-study/';
const solveForTomorrow = 'https://www.samsung.com/us/solvefortomorrow/';
const americanRocketryChallenge = 'https://www.rocketrychallenge.org/';
const rocketryLaunchPost = post('7528279169831583745');
const ssrn = 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6930599';
const minutes = 'https://swagit-attachments.granicus.com/uploads/video/agenda_file/383346/April_24__2026_at_9_00_AM_-_Regular_Meeting.pdf#page=8';
const bio = 'Manas Agarwal is a Heritage High School student in Frisco, Texas. He builds rockets with Heritage Hydrazines, competes in math, and serves in Civil Air Patrol.';
const capRoute = 'civil-air-patrol/';
const campusRoute = 'campus-life/';
const researchRoute = 'projects/#research';
const mathNotesRoute = 'math-notes/';
const recreationalMath = github + '/recreational-math';
const leaps = 'https://leapsinbounds.org/contributors/lostden/';
const newBounds = 167;
const coloringStudyCount = writeupContent['slow-coloring'].papers.length;
const mathNotesByDate = [...mathNotes].sort((a, b) => b.date.localeCompare(a.date));
const mathNoteDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const heritageRaceResults = 'https://tx.milesplit.com/meets/708454-uil-5a-district-11-2025/results/1225253/raw';
const collaborators = 'Shiven Garisa and Sohan Bhat';

const tenPinsSite = 'https://lostden.github.io/ten-pins/';
const tenPinsProject = {
  id: 'ten-pins',
  cv: 'Built a satellite mapping puzzle and tested ten-site predictions on 18 summer days.',
  title: 'Ten Pins',
  year: 2026,
  month: 12,
  date: 'Dec 2026',
  image: 'ten-pins.jpg',
  alt: 'An amber pushpin above a 3D map of Dallas–Fort Worth surface temperatures',
  summary: 'Place ten pins on a 3D map of North Texas. Watch the heat map rise, then see how your prediction compares with the satellite image.',
  note: 'Can ten carefully chosen temperature readings beat fifty random ones?',
  url: 'write-ups/ten-pins/',
  projectUrl: tenPinsSite,
  links: [['Play', tenPinsSite + 'play/'], ['Research', tenPinsSite + 'research/'], ['GitHub', github + '/ten-pins']],
};

const heatAtlasSite = 'https://lostden.github.io/dfw-heat-atlas/';
const heatAtlasProject = {
  id: 'dfw-heat-atlas',
  cv: 'Mapped ten summers of surface temperatures across Dallas–Fort Worth using 45 Landsat images.',
  title: 'DFW Heat Atlas',
  year: 2026,
  month: 12,
  date: 'Dec 2026',
  image: 'dfw-heat-atlas.jpg',
  alt: 'Summer surface temperatures across Dallas–Fort Worth, with areas warmer than rural land in orange and yellow and lakes in blue',
  summary: 'An interactive 3D map of urban growth and summer surface temperatures across Dallas–Fort Worth from 2017 to 2026.',
  note: 'I used 45 Landsat images to compare newly developed areas with older neighborhoods and rural land.',
  url: 'write-ups/dfw-heat-atlas/',
  links: [['Open atlas', heatAtlasSite], ['Report (PDF)', heatAtlasSite + 'data/DFW_decade.pdf'], ['GitHub', github + '/dfw-heat-atlas']],
};

const orbitLabSite = 'https://lostden.github.io/orbitlab/';
const orbitLabProject = {
  id: 'orbitlab',
  cv: 'Built a 3D orbital decay simulator and compared two methods of estimating time in orbit.',
  title: 'OrbitLab',
  year: 2026,
  month: 12,
  date: 'Dec 2026',
  image: 'orbitlab-preview.jpg',
  alt: 'OrbitLab’s 3D view of a satellite 400 km above Earth at sunrise',
  summary: 'A 3D simulator for testing how starting altitude, exposed area, and air density affect a satellite’s time in orbit.',
  note: 'Modeling a satellite’s descent from 400 km to 120 km under atmospheric drag.',
  url: 'write-ups/orbitlab/',
  links: [['Simulator', orbitLabSite + '#simulator'], ['Report (PDF)', orbitLabSite + 'orbitlab-report.pdf'], ['GitHub', github + '/orbitlab']],
};

const eolwallSite = 'https://eolwall.netlify.app/';
const eolwallDemo = {
  id: 'eolwall-demo',
  title: 'EOLwall demo',
  src: 'assets/eolwall-demo.mp4',
  transcript: eolwallTranscript,
  speechEnd: 185.25,
  poster: 'assets/eolwall-preview.webp',
  width: 1280,
  height: 720,
};
const eolwallProject = {
  id: 'eolwall',
  cv: 'Analyzed ten years of E-rate filings for a school firewall planning tool with a four-person team.',
  title: 'EOLwall',
  year: 2026,
  month: 12,
  date: 'Dec 2026',
  image: 'eolwall-preview.webp',
  alt: 'EOLwall title card with the project name beside an animated wall of white blocks',
  summary: 'A tool that helps school districts check firewall support, compare replacements, and estimate costs with E-rate funding.',
  note: 'How we counted school districts across ten years of firewall purchase records for the Presidential SI Challenge.',
  collaborators: 'Sohan Bhat, Kaushal Reddy Duddugunta, and Shiven Garisa',
  submission: 'Built for the 2026–27 Presidential SI Challenge',
  url: 'write-ups/eolwall/',
  links: [['Open EOLwall', eolwallSite], ['Watch demo', 'write-ups/eolwall/#' + eolwallDemo.id]],
};

const clearPathRepository = github + '/clearpath';
const clearPathDemo = {
  id: 'clearpath-demo',
  title: 'ClearPath demo',
  src: 'assets/clearpath-demo.mp4',
  transcript: clearPathTranscript,
  speechEnd: 148.9,
  poster: 'assets/clearpath-preview.png',
  width: 832,
  height: 464,
};
const clearPathProject = {
  id: 'clearpath',
  cv: 'Co-designed a React Native weather alert and preparedness app with Shiven Garisa for the Congressional App Challenge.',
  title: 'ClearPath',
  year: 2026,
  month: 10,
  date: 'Dec 2026',
  image: 'clearpath-preview.png',
  alt: 'ClearPath demo screen showing a simulated flash flood warning near Frisco',
  summary: 'An app that brings official weather alerts, hazard maps, and preparedness tools together for Texas families.',
  note: 'Congressional App Challenge submission · TX-04',
  collaborators: 'Shiven Garisa',
  submission: 'Submitted to the Congressional App Challenge · TX-04',
  url: 'write-ups/clearpath/',
  links: [['Watch demo', 'write-ups/clearpath/#' + clearPathDemo.id], ['GitHub repository', clearPathRepository]],
};

const meridian26Project = {
  id: 'meridian-26',
  cv: 'Modeled a 26-container freighter in OpenVSP and simulated its performance for NASA Dream With Us.',
  title: 'Meridian 26',
  year: 2026,
  month: 12,
  date: 'Dec 2026',
  image: 'meridian-26-cover.webp',
  alt: 'Rendering of the Meridian 26 freighter with three engines and upturned wingtips',
  summary: 'A conceptual freighter designed to carry 26 cargo containers over 3,000 nautical miles on liquefied natural gas.',
  note: 'Heritage Hydrazines · NASA Dream with Us High School Engineering Design Challenge',
  collaborators: 'Sohan Bhat, Shiven Garisa, and Kaushal Reddy Duddugunta',
  submission: 'Submitted to the NASA Dream With Us Challenge',
  url: 'write-ups/meridian-26/',
  links: [
    ['Engineering notebook (PDF)', 'assets/meridian-26-engineering-notebook.pdf?v=62c5fa86'],
    ['Freight presentation (PPTX)', 'assets/meridian-26-freight-presentation.pptx'],
  ],
};

const hulloProject = {
  id: 'hullo',
  cv: 'Co-built interactive NASA mission lessons with ' + collaborators + '. NASA Space Apps Global Nominee.',
  title: 'Hullo',
  year: 2026,
  month: 11,
  image: 'hullo-preview.webp',
  alt: 'Hullo’s homepage with Earth rising over the Moon',
  summary: 'Explore the hardware we left in space with real NASA mission data.',
  note: 'NASA Space Apps 2026',
  award: 'Global Nominee',
  collaborators,
  url: 'write-ups/hullo/',
  links: [['Live site', hullo], ['Mission data', hullo + 'sources/'], ['Worksheets', hullo + 'classroom/']],
};

const shadyProject = {
  id: 'shady',
  cv: 'Modeled campus shade with ' + collaborators + ' for Samsung Solve for Tomorrow.',
  title: 'Shady',
  year: 2026,
  month: 12,
  image: 'shady-preview.png',
  alt: 'Shady’s interactive 3D school model with the path of the sun above campus',
  summary: 'An interactive 3D heat model for testing where trees and shade structures could cool a school campus.',
  collaborators,
  submission: 'Submitted to Samsung Solve for Tomorrow',
  url: 'write-ups/shady/',
  links: [['Open Shady', shady], ['Case study', shadyCaseStudy], ['Samsung Solve for Tomorrow', solveForTomorrow]],
};

const shadyWriteup = {
  ...shadyProject,
  title: 'Building Shady',
  note: 'Modeling how much shade trees and a sail could add at Heritage High School.',
  date: 'Dec 2026',
};

const foreignEngagement = {
  id: 'foreign-engagement',
  cv: 'Developed a composite index for ten fiscal year 2024 cases. Working paper on SSRN, submitted to The Hinksey Review.',
  title: 'U.S. Foreign Engagement',
  year: 2025,
  image: await findAsset('foreign-engagement', ['webp', 'jpg', 'png']),
  alt: 'Title page of the U.S. Foreign Engagement working paper by Manas Agarwal',
  paperTitle: 'Measuring Strategic-Economic Return on U.S. Foreign Engagement',
  summary: 'An economics working paper on measuring the return of U.S. foreign engagement.',
  note: 'Working paper · 2026',
  submission: 'Submitted to The Hinksey Review',
  url: 'write-ups/foreign-engagement/',
  links: [['Working paper on SSRN', ssrn]],
};

const rocketryProject = {
  id: 'heritage-hydrazines',
  cv: 'Practiced launching a trainer and worked on the Heritage Hydrazines rocket design for the 2027 competition.',
  title: 'American Rocketry Challenge',
  year: 2026,
  month: 12,
  image: 'hydrazines-mock-1-cover.jpg',
  alt: 'Exterior rendering of the Heritage Hydrazines Mock 1 model rocket',
  summary: 'Model rocketry with Heritage Hydrazines for the 2027 challenge.',
  url: 'write-ups/heritage-hydrazines/',
  links: [['Design sheet (PDF)', 'assets/hydrazines-mock-1.pdf'], ['Practice launch on LinkedIn', rocketryLaunchPost]],
};

const rocketryWriteup = {
  ...rocketryProject,
  title: 'Heritage Hydrazines',
  image: 'hydrazines-mock-1-sheet.png',
  alt: 'Mock 1 design sheet showing the model rocket exterior and a labeled cutaway of the egg payload and parachute',
  note: 'Preparing for the 2027 American Rocketry Challenge at Heritage High School.',
  date: 'Dec 2026',
};

const projects = [
  tenPinsProject,
  heatAtlasProject,
  orbitLabProject,
  eolwallProject,
  meridian26Project,
  clearPathProject,
  hulloProject,
  shadyProject,
  foreignEngagement,
  rocketryProject,
];

const research = [
  {
    id: 'uw-madison',
    title: 'University of Wisconsin–Madison',
    note: 'Research Assistant · College of Engineering · Since Dec 2026',
    summary: 'I’m exploring aerospace engineering topics to develop a focused research question for my internship.',
    links: [['College of Engineering', 'https://engineering.wisc.edu/']],
  },
  {
    id: 'strathclyde',
    title: 'University of Strathclyde',
    note: 'Research Intern, Data Analysis · Since Jun 2026',
    summary: 'I work with Dr. Didier Devaurs and use R to study how immune-cell counts change over time. I explore and visualize longitudinal data and fit mixed-effects models.',
    links: [['Research write-up', 'write-ups/statistical-modeling/'], ['Dr. Didier Devaurs', 'https://www.strath.ac.uk/staff/devaursdidierdr/']],
  },
];

const campus = [
  {
    id: 'track-cross-country',
    title: 'Track & Cross Country',
    image: 'heritage-cross-country.jpg',
    alt: 'Heritage High School cross-country runners and coaches at a meet',
    note: 'Heritage High School · Cross-country co-captain',
    summary: 'I run track and cross country for Heritage. Our boys’ cross-country team placed third at districts and qualified for UIL Region II in both 2024 and 2025. I also help at middle school track and cross-country meets.',
    links: [['Race profile', mileSplit], ['District results', heritageRaceResults], ['District trophy photo', 'assets/uil-cross-country-award.jpg']],
  },
  {
    id: 'orchestra',
    title: 'Orchestra',
    note: 'Heritage High School Orchestra · Media Officer',
    summary: 'I’ve served as a media officer for Heritage Orchestra, creating social posts to promote concerts and help the program reach the community.',
    links: [['Frisco ISD fine arts programs', 'https://www.friscoisd.org/page/secondary-fine-arts']],
  },
  {
    id: 'ssac',
    title: 'Student Advisory Council (SSAC)',
    image: 'ssac-board-recognition.jpg',
    alt: 'Student advisory council members recognized at a Frisco ISD board meeting',
    note: 'Frisco ISD · Heritage campus representative · Since Sep 2025',
    summary: 'I represent Heritage High School on the Superintendent’s Student Advisory Council (SSAC), where I share student perspectives on district policy and legislative issues that affect our schools. I also serve on Frisco ISD’s District of Innovation Committee.',
    links: [['Frisco ISD district committees', 'https://www.friscoisd.org/o/hhs/article/3054606/']],
  },
];

const slowColoringStudy = {
  id: 'slow-coloring',
  title: 'The slow-coloring game',
  url: 'write-ups/slow-coloring/',
  image: 'slow-coloring.svg',
  alt: 'Two graphs with eight vertices. On the left six triangles share one edge. On the right one triangle attaches to a neighboring triangle instead.',
  date: 'Dec 2026',
  note: 'Moving one edge drops the score from 15 to 14. I directed ' + coloringStudyCount + ' studies of this game. OpenAI Codex developed the arguments, drafted the papers and wrote the Lean proofs.',
  subtitle: 'An eight-vertex example and ' + coloringStudyCount + ' preprints on optimal play.',
  sourceLinks: [['Browse all preprints and proofs', 'write-ups/slow-coloring/#papers']],
};

const modularInversions = {
  id: 'modular-inversions',
  title: 'A vertex congruence for modular inversions',
  url: 'https://doi.org/10.5281/zenodo.25671136',
  date: 'Dec 2026',
  note: 'Plot pairs of modular inverses, then stretch a rubber band around the points. How many corners does it make? This preprint studies the remainder when that count is divided by four. I chose the problem and used OpenAI Codex to develop the proof and prepare the paper.',
  sourceLinks: [
    ['Preprint on Zenodo', 'https://doi.org/10.5281/zenodo.25671136'],
    ['Lean proof on GitHub', github + '/modular-inversions-lean'],
  ],
};

const olympiadWriteup = {
  id: 'nsucrypto',
  title: 'NSUCRYPTO 2026',
  image: 'nsucrypto.jpg',
  alt: '2026 NSUCRYPTO competition banner',
  note: 'International Olympiad Gold Medal and the highest score in the individual school round.',
  date: 'Dec 2026',
  url: 'write-ups/nsucrypto/',
};
const hulloWriteup = {
  ...hulloProject,
  title: 'Building Hullo',
  note: 'An interactive tour of Apollo, Ingenuity, and Voyager.',
  date: 'Dec 2026',
};
const modelingWriteup = {
  id: 'statistical-modeling',
  title: 'Modeling Blood Cell Counts in R',
  note: 'Mixed-effects modeling with Generation Scotland data at the University of Strathclyde.',
  date: '2026',
  url: 'write-ups/statistical-modeling/',
};
const foreignWriteup = {
  ...foreignEngagement,
  title: 'Measuring the Return on U.S. Foreign Engagement',
  note: 'Research began in ' + foreignEngagement.year + '. ' + foreignEngagement.submission + ' for publication.',
  date: 'Jul 2026',
};

const civilAirPatrol = [
  {
    id: 'civil-air-patrol',
    title: 'Texas Wing Summer Encampment',
    image: 'chinook.jpg',
    alt: 'Lima Flight cadets posing in front of a U.S. Army Chinook helicopter',
    photoCaption: 'Lima Flight at Texas Wing Encampment',
    note: '2026 · Overall Valor Flight',
    summary: 'Our 12-person Lima Flight received the overall Valor Flight award at Texas Wing’s 2026 Summer Encampment. I spent the week training with other cadets and learning how to lead within a team.',
    links: [['LinkedIn post', post('7484395562549542912')], ['Encampment photo', 'assets/encampment.jpg']],
  },
  {
    id: 'emergency-services',
    title: 'Texas Emergency Services Conference',
    image: 'emergency-services.jpg',
    alt: 'Manas at the Texas Emergency Services Conference',
    note: '2026 · Civil Air Patrol representative',
    summary: 'I represented Civil Air Patrol at the Texas Emergency Services Conference and learned about the tools and teams behind emergency response.',
    links: [['LinkedIn post', post('7530506057278763008')]],
  },
  {
    id: 'civics',
    title: 'Cadet Civic Engagement',
    image: 'collin-college-board.jpg',
    alt: 'A Civil Air Patrol cadet addressing the Collin College Board of Trustees',
    note: 'Civic Committee vice chair',
    summary: 'I helped set up the Civic Committee as its first secretary and now serve as vice chair. On March 24, 2026, I spoke to the Collin College Board of Trustees about how cadets develop public speaking and decision-making skills.',
    links: [['Board minutes', minutes], ['LinkedIn post', post('7442398957428879360')]],
  },
];

const service = [
  {
    id: 'keep-our-city-clean',
    cv: 'Led 20+ recurring volunteers in removing over 750 pounds of litter from Frisco parks and roadsides.',
    title: 'Keep Our City Clean',
    image: 'kocc-stream-clean.jpg',
    alt: 'Keep Our City Clean volunteers with bags of litter collected at the 2025 Frisco Commons stream cleanup',
    note: 'Founder and president · Jul 2024–Nov 2025',
    summary: 'I founded and led a student volunteer group that cleaned parks and roadsides in Frisco. We adopted North East Park and Independence Road, brought together 20+ recurring student volunteers, and removed more than 750 pounds of litter.',
    links: [['View the 2025 cleanup photo', 'assets/kocc-stream-clean.jpg']],
  },
  {
    id: 'conservation',
    title: 'Youth Conservation Program',
    image: 'youth-conservation-certificate.png',
    alt: 'MobilizeGreen certificate confirming Manas Agarwal completed the 2026 Summer Virtual Youth Conservation Program',
    photoCaption: 'Program completion certificate',
    note: 'Intern · MobilizeGreen and USDA Forest Service · Summer 2026',
    summary: 'I completed the virtual Youth Conservation Program, a summer internship focused on conservation and youth leadership.',
    links: [['Program', 'https://www.mobilizegreen.org/youth-conservation-program'], ['LinkedIn post', post('7466697495872471040')]],
  },
  {
    id: 'gem-academy',
    cv: 'Volunteered over 80 hours with children in kindergarten through fifth grade.',
    title: 'GEM Academy',
    image: 'gem-academy-logo.png',
    alt: 'GEM Academy and Center logo',
    logo: true,
    note: 'Childcare and tutoring volunteer · Since Jul 2025',
    summary: 'I’ve volunteered more than 80 hours tutoring and caring for children from kindergarten through fifth grade.',
    links: [['GEM Academy website', 'https://www.gemcenters.org/']],
  },
  {
    id: 'engin',
    cv: 'Taught students in Ukraine online for over 25 hours.',
    title: 'ENGin',
    image: 'engin-logo.png',
    alt: 'ENGin logo',
    logo: true,
    note: 'Volunteer English teacher · Mar 2025–Jan 2026',
    summary: 'I spent more than 25 hours teaching English online to students in Ukraine.',
    links: [['ENGin volunteer program', 'https://www.enginprogram.org/volunteer']],
  },
  {
    id: 'white-tiger-taekwondo',
    title: 'White Tiger Taekwondo',
    image: 'white-tiger-frisco-group.png',
    alt: 'White Tiger Taekwondo group in uniform at the training studio',
    photoCaption: 'White Tiger Taekwondo group photo',
    brandLogo: 'white-tiger-frisco-logo.png',
    note: 'Junior instructor',
    summary: 'I’ve taught Taekwondo students and volunteered at tournaments and belt tests.',
    links: [['Third-degree black belt certificate', 'assets/third-degree-black-belt.png']],
  },
  {
    id: 'meet-volunteering',
    cv: 'Helped run middle school track and cross-country meets for over 10 hours.',
    title: 'Track and Cross Country Meet Volunteering',
    image: 'uil-cross-country-award.jpg',
    alt: 'Manas Agarwal holding the Heritage team’s 2024 district cross-country trophy and his medal',
    photoCaption: '2024 district cross-country meet',
    brandLogo: 'heritage-coyotes-logo.png',
    note: 'Heritage High School · Since Sep 2024',
    summary: 'I’ve volunteered more than 10 hours helping run middle school track and cross country meets for younger athletes.',
    links: [['Track and cross country', campusRoute + '#track-cross-country']],
  },
];

const honors = [
  {
    id: 'aime-qualifier',
    title: 'AIME Qualifier',
    highlight: '90/150 on AMC 12A',
    cv: 'Scored 90/150 on AMC 12A and qualified for the 2027 exam.',
    note: 'Qualified for the 2027 American Invitational Mathematics Examination.',
    url: linkedin,
    badge: { tone: 'blue', logo: 'maa-logo.png', issuer: 'Mathematical Association of America' },
  },
  {
    id: 'clmc-gold',
    title: 'CLMC International Gold',
    cv: '80/80 · International Champions and Grade 11 golds in 2026.',
    highlight: 'Two international golds',
    note: '80/80 in the 2026 Canada Lynx Mathematical Competition. Gold in International Champions and International Grade 11.',
    url: lynx,
    badge: { tone: 'maple', logo: 'cms-logo.png', issuer: 'Canadian Mathematical Society' },
  },
  {
    id: 'nsucrypto-first',
    title: 'International Olympiad Gold Medal',
    highlight: '22 points',
    cv: 'NSUCRYPTO 2026 · Top individual school score worldwide (22 points).',
    note: 'NSUCRYPTO International Students’ Olympiad in Cryptography · First place and highest score worldwide in the 2026 individual school division.',
    url: olympiad,
    badge: { tone: 'gold', logo: 'nsucrypto-logo.jpg', issuer: 'NSUCRYPTO', compact: true, image: 'nsucrypto-first.png' },
  },
  {
    id: 'george-washington-honor-medal',
    title: 'George Washington Honor Medal',
    highlight: 'Youth Essay',
    note: 'Founding Forward recognized my essay on the Declaration of Independence’s relevance today · 2026',
    url: post('7508670800040718336'),
    badge: { tone: 'lavender', logo: 'founding-forward-logo.svg', issuer: 'Founding Forward', compact: true },
  },
  {
    id: 'congressional-award',
    title: 'Congressional Award STEM Star',
    note: 'Silver and Bronze Certificates with STEM Star · 2026',
    url: 'https://www.congressionalaward.org/stem/',
    badge: { tone: 'green', logo: 'congressional-stem-star.png', issuer: 'The Congressional Award STEM Star', compact: true },
  },
  {
    id: 'college-board-school-recognition',
    title: 'College Board School Recognition Award',
    note: 'National Recognition Program · Heritage High School · Jun 2026',
    url: linkedinHonors,
    badge: { tone: 'blue', logo: 'school-recognition-seal.png', issuer: 'College Board National Recognition Program seal', compact: true },
  },
  {
    id: 'legal-eagle-bee',
    title: 'Legal Eagle Bee · Fourth Place',
    cv: 'Worldwide, Grade 11 · Jun 2026',
    note: 'Fourth worldwide in Grade 11 · Jun 2026',
    url: 'https://www.legaleaglebee.com/june-2026',
    badge: { tone: 'lavender', logo: 'legal-eagle-bee-logo.png', issuer: 'LegalEagleBee', compact: true },
  },
  {
    id: 'texas-personal-finance',
    title: 'Texas Personal Finance Challenge · State Runner-up',
    note: 'Heritage High School’s Nuggets team · May 2026',
    url: linkedinHonors,
    badge: { tone: 'green', logo: 'texas-personal-finance-logo.png', issuer: 'Texas Personal Finance Challenge' },
  },
  {
    id: 'cap-valor-flight',
    title: 'Overall Encampment Valor Flight',
    note: 'Civil Air Patrol · Lima Flight, Texas Wing Summer Encampment · 2026',
    url: capRoute + '#civil-air-patrol',
    badge: { tone: 'blue', logo: 'civil-air-patrol-logo.png', issuer: 'Civil Air Patrol', compact: true },
  },
  {
    id: 'ap-scholar-with-distinction',
    title: 'AP Scholar with Distinction',
    note: 'College Board · Jun 2026',
    url: linkedinHonors,
    badge: { tone: 'blue', logo: 'ap-program-logo.png', issuer: 'College Board Advanced Placement', compact: true },
  },
  {
    id: 'yongin-sparring',
    title: 'Yongin University Sparring Championship · Winner',
    cv: 'Dallas, Texas · Feb 2025',
    note: 'International World Class Sparring Championship · Dallas · Feb 2025',
    url: linkedinHonors,
    badge: { tone: 'gold', logo: 'yong-in-logo.png', issuer: 'Yong In University Taekwondo Alumni USA', compact: true },
  },
  {
    id: 'uil-cross-country',
    title: 'UIL Cross Country · District Third Place',
    note: 'Heritage boys’ team · UIL Region II qualifier in 2024 and 2025',
    url: campusRoute + '#track-cross-country',
    badge: { tone: 'maple', logo: 'uil-logo.svg', issuer: 'University Interscholastic League', dark: true },
  },
];

const credentials = [
  {
    title: 'AI Foundations',
    note: 'OpenAI Academy · Nov 2026',
    image: 'ai-foundations.jpg',
    alt: 'OpenAI Academy AI Foundations badge',
  },
  {
    title: 'Introductory Communications User Training',
    note: 'Civil Air Patrol · Oct 2025',
    image: 'icut-certificate.png',
    alt: 'Civil Air Patrol ICUT certificate with membership number redacted',
  },
  {
    title: 'Third-degree black belt',
    note: 'White Tiger Taekwondo · Kukkiwon 3rd Poom · Jun 2024',
    image: 'third-degree-black-belt.png',
    alt: 'Kukkiwon 3rd Poom certificate with birth date and certificate number redacted',
  },
];

const vectors = {
  pin: '<path d="M12 22s7-5 7-12a7 7 0 0 0-14 0c0 7 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10.5v6.2M8 7.5v.2m4 9v-6.2m0 2.3c0-3.1 5-3.1 5 0v3.9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
};

function icon(name, size) {
  return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + vectors[name] + '</svg>';
}

function sketchedArrow(className, width, height, path) {
  return '<svg class="sketched-arrow ' + className + '" aria-hidden="true" focusable="false" width="' + width
    + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '"><path d="' + path + '"></path></svg>';
}

async function findAsset(stem, extensions) {
  for (const extension of extensions) {
    const file = stem + '.' + extension;
    try {
      await access(join('docs', 'assets', file));
      return file;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  return undefined;
}

function escape(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function address(href, root) {
  if (href.startsWith('https:') || href.startsWith('mailto:')) return escape(href);
  return escape(root + href);
}

function link(label, href, root, style = 'text-link') {
  return '<a class="' + style + '" href="' + address(href, root) + '">' + escape(label) + '</a>';
}

function more(label, href, root, location = '') {
  return '<a class="more ' + location + '" href="' + address(href, root) + '">' + escape(label) + icon('arrow', 16) + '</a>';
}

function image(item, root, className = '', eager = false) {
  const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return '<img class="' + className + '" src="' + root + 'assets/' + item.image + '" alt="' + escape(item.alt) + '"' + load + ' decoding="async">';
}

function artwork(item, root, className = '') {
  if (item.image) return image(item, root, className);
  return '<div class="paper-cover ' + className + '" aria-hidden="true"><div><p>Manas Agarwal</p>'
    + '<strong class="paper-title">' + escape(item.paperTitle) + '</strong>'
    + '<strong class="paper-short">' + escape(item.title) + '</strong><small>Working paper · 2026</small></div></div>';
}

function card(item, root, variant) {
  const href = item.projectUrl ?? item.url;
  const controls = item.id + '-links';
  const hasActions = item.links.length > 0;
  const actions = hasActions ? '<button class="card-hint" type="button" aria-label="Links for ' + escape(item.title)
    + '" aria-expanded="false" aria-controls="' + controls + '" hidden>' + icon('plus', 17) + '</button><div class="card-actions" id="'
    + controls + '">' + item.links.map(([label, url]) => link(label, url, root)).join('') + '</div>' : '';
  return '<li class="card ' + variant + '"><div class="card-frame"' + (hasActions ? ' data-card' : '')
    + '><a class="card-shot" href="' + address(href, root) + '" aria-label="' + escape(item.title) + '">'
    + artwork(item, root) + '</a>' + actions + '</div><div class="card-copy"><h3>'
    + link(item.title, href, root) + '</h3>'
    + (variant === 'project' ? '<p>' + escape(item.summary) + '</p>' : '')
    + (item.projectUrl ? '<p>' + link('Read the ' + item.title + ' write-up', item.url, root) + '</p>' : '')
    + (item.collaborators ? '<p class="project-credit">With ' + escape(item.collaborators) + '</p>' : '')
    + (item.submission ? '<p class="project-submission">' + escape(item.submission) + '</p>' : '')
    + (item.award ? '<a class="project-award" href="' + address('honors/#nasa', root) + '">' + escape(item.award) + ' · NASA Space Apps 2026</a>' : '')
    + '</div></li>';
}

function grid(items, root, variant) {
  return '<ul class="cards ' + variant + '-cards">' + items.map(item => card(item, root, variant)).join('') + '</ul>';
}

function writeups(items, root, full = false) {
  const connector = full ? '' : sketchedArrow('writeup-arrow', 45, 29, 'M1 0V5Q1 16.8 12.8 16.8H43M37.5 11.3 43 16.8l-5.5 5.5');
  return '<ul class="writeups' + (full ? ' writeup-index' : '') + '">' + items.map(item => {
    const sourceLinks = full && item.sourceLinks?.length ? '<p class="links">'
      + item.sourceLinks.map(([label, url]) => link(label, url, root)).join('') + '</p>' : '';
    const target = full && item.id ? ' id="' + escape(item.id) + '"' : '';
    return '<li' + target + '><h3>' + link(item.title, item.url, root) + (full ? '<span class="writeup-date">' + escape(item.date) + '</span>' : '')
      + '</h3><p>' + connector + escape(item.note) + '</p>' + sourceLinks + '</li>';
  }).join('') + '</ul>';
}

function listMathNotes(notes, root, full = false) {
  return writeups(notes.map(note => ({
    title: note.title,
    url: note.url,
    date: mathNoteDate.format(new Date(note.date)),
    note: note.summary,
    sourceLinks: note.sourceLinks,
  })), root, full);
}

function entries(items, root, className = '', pictures = false) {
  return '<ul class="entries ' + className + '">' + items.map(item => {
    const title = item.badge ? awardBadge(item, item.url, root)
      : item.url ? link(item.title, item.url, root) : escape(item.title);
    const target = item.id ? ' id="' + escape(item.id) + '"' : '';
    const result = item.highlight ? '<p class="honor-result">' + escape(item.highlight) + '</p>' : '';
    const thumbnail = pictures && item.image
      ? '<a class="credential-preview" href="' + address('assets/' + item.image, root)
        + '" aria-label="View image for ' + escape(item.title) + '">'
        + image(item, root, 'credential-image') + '</a>'
      : '';
    return '<li' + target + '>' + thumbnail + '<h3>' + title + '</h3>' + result + '<p>' + escape(item.note) + '</p></li>';
  }).join('') + '</ul>';
}

function social(label = false) {
  return '<a class="social" href="' + linkedin + '" aria-label="Manas Agarwal on LinkedIn">' + icon('linkedin', 20) + (label ? '<span>LinkedIn</span>' : '') + '</a>';
}

function orcidLink(full = false) {
  const label = full ? 'ORCID iD ' + orcidId : 'ORCID';
  return '<a class="text-link" rel="me" href="' + orcid + '" aria-label="' + authorName + ' on ORCID, ' + orcidId + '">' + label + '</a>';
}

function nav(active, root) {
  const sections = [['Projects', 'projects/'], ['Write-ups', 'write-ups/'], ['Math Notes', mathNotesRoute, 'Math'], ['Campus Life', campusRoute, 'Campus'], ['Civil Air Patrol', capRoute, 'CAP'], ['Service', 'service/'], ['Honors', 'honors/'], ['CV', 'resume/']];
  const links = sections.map(([label, href, shortLabel]) => {
    const current = active === href ? ' aria-current="page"' : '';
    const accessibleLabel = shortLabel ? ' aria-label="' + escape(label) + '"' : '';
    const text = shortLabel
      ? '<span class="nav-full">' + escape(label) + '</span><span class="nav-short">' + escape(shortLabel) + '</span>'
      : escape(label);
    return '<a href="' + address(href, root) + '"' + current + accessibleLabel + '>' + text + '</a>';
  }).join('');
  return '<nav class="toolbar" aria-label="Site"><div class="container"><a class="home" href="' + root
    + '" aria-label="Manas Agarwal home"><img src="' + root + 'assets/mark.svg" width="26" height="26" alt=""></a><div class="toolbar-links">' + links + '</div></div></nav>';
}

function footer(root) {
  return '<footer class="footer"><div class="container"><div class="footer-row"><p>© 2026 ' + link(authorName, '', root) + '</p><div class="footer-links">'
    + link(email, 'mailto:' + email, root) + link('CV', 'resume/', root) + link('GitHub', github, root) + orcidLink() + social() + '</div></div>'
    + '<p class="footer-credit">Design inspired by ' + link('Sohan Bhat', 'https://sohanbhat.me/', root) + '</p></div></footer>';
}

function structuredData(url, title, description, article, imageUrl) {
  const author = { '@type': 'Person', '@id': siteUrl + '#person', name: authorName, url: siteUrl };
  const site = { '@type': 'WebSite', '@id': siteUrl + '#website', name: authorName, url: siteUrl };
  let data;
  if (url === siteUrl) {
    data = { '@graph': [
      { ...site, alternateName: new URL(siteUrl).hostname, publisher: { '@id': author['@id'] } },
      {
        '@type': 'ProfilePage', url, name: authorName, description, isPartOf: { '@id': site['@id'] },
        mainEntity: {
          ...author, description, image: new URL('assets/' + portrait.image, siteUrl).href,
          sameAs: [linkedin, github, orcid, mileSplit],
        },
      },
    ] };
  } else if (article) {
    data = {
      '@type': 'Article', headline: title, url, mainEntityOfPage: url, description, author,
      isPartOf: site, image: imageUrl,
    };
  } else {
    data = { '@type': 'WebPage', url, name: title, description, author, isPartOf: site };
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c');
  return '<script type="application/ld+json">' + json + '</script>';
}

function document(url, { title, active, root, body, description, article }) {
  const fullTitle = url === siteUrl ? authorName + ' | Aerospace, Applied Math & Research' : title + ' · ' + authorName;
  // Keep the custom rocket preview on the two pages that feature Mock 1.
  const useRocket = url === siteUrl || article?.item === rocketryWriteup;
  const preview = useRocket ? { image: 'hydrazines-mock-1-link-preview.jpg', alt: rocketryProject.alt }
    : article?.item.image ? article.item : article?.gallery?.[0];
  const imageUrl = new URL('assets/' + (preview ?? portrait).image, siteUrl).href;
  const openGraph = Object.entries({
    'og:type': article ? 'article' : 'website',
    'og:site_name': authorName,
    'og:title': fullTitle,
    'og:description': description,
    'og:url': url,
    'og:image': imageUrl,
    'og:image:alt': (preview ?? portrait).alt,
    ...(useRocket && { 'og:image:type': 'image/jpeg', 'og:image:width': '1200', 'og:image:height': '627' }),
  }).map(([name, value]) => '<meta property="' + name + '" content="' + escape(value) + '">').join('');
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<title>' + escape(fullTitle) + '</title><meta name="description" content="' + escape(description) + '">'
    + (url ? '<link rel="canonical" href="' + escape(url) + '">' : '<meta name="robots" content="noindex">')
    + '<meta name="author" content="' + escape(authorName) + '">'
    + (url === siteUrl ? '<meta name="google-site-verification" content="ffBfpJswXYVq1c9EOzOkmnDIWq9rHt10EriC_2qckBY" />' : '')
    + (url ? structuredData(url, title, description, article, preview && imageUrl) + openGraph : '')
    + '<meta name="theme-color" content="#e5f2ff"><link rel="icon" href="' + root + 'assets/mark.svg">'
    + '<link rel="preload" href="' + root + 'assets/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>'
    + '<link rel="stylesheet" href="' + root + 'assets/site.css?v=' + stylesheetVersion + '"><script src="' + root + 'assets/cards.js" defer></script></head><body>'
    + '<a class="skip-link" href="#content">Skip to content</a>' + nav(active, root) + body + footer(root) + '</body></html>';
}

function awardTag(root) {
  return '<img class="nominee-badge" src="' + root + 'assets/global-nominee.svg" width="234" height="38" alt="Global Nominee">';
}

function awardLogo(logo, issuer, root, { compact = false, dark = false } = {}) {
  const size = compact ? ' award-logo--compact' : '';
  const background = dark ? ' award-logo--dark' : '';
  return '<span class="award-logo' + size + background + '" title="' + escape(issuer) + '"><img src="' + root + 'assets/' + logo + '" alt=""></span>';
}

function awardBadge(award, href, root) {
  const { tone, image, logo, issuer } = award.badge;
  const medal = image ? '<img class="award-medal" src="' + root + 'assets/' + image + '" width="11" height="16" alt="">' : '';
  return '<a class="award-badge award-badge--' + tone + '" href="' + address(href, root) + '">'
    + awardLogo(logo, issuer, root, award.badge) + medal + '<span>' + escape(award.title) + '</span></a>';
}

function home() {
  const root = './';
  const awardBadges = honors.filter(award => award.highlight && award.id !== 'george-washington-honor-medal')
    .map(award => '<li>' + awardBadge(award, 'honors/#' + award.id, root) + '</li>').join('');
  const capCards = civilAirPatrol.map(activity => ({ ...activity, url: capRoute + '#' + activity.id }));
  const researchLinks = research.map(role => ({ ...role, url: 'projects/#' + role.id }));
  const main = [
    '<main id="content" class="home-content"><header class="hero"><div class="container hero-layout">',
    '<div class="hero-intro"><h1>' + escape(authorName) + '</h1><div class="hero-details">',
    '<h2 class="hero-focus"><span id="aerospace-heading">Aerospace</span><button hidden type="button" id="artemis-launch-trigger" aria-label="Aerospace, play the Artemis II launch" aria-haspopup="dialog" aria-controls="artemis-launch">',
    '<span class="aerospace-label">Aerospace</span><span class="launch-hint" aria-hidden="true">',
    sketchedArrow('aerospace-arrow', 28, 16, 'M26 12Q17 4 3 8M3 8l5-5M3 8l6 3'),
    '<span>Play the launch</span></span></button></h2>',
    '<p class="subtitle">Rocketry, research, and applied math.</p>',
    '<aside class="hero-project" aria-labelledby="featured-hydrazines">',
    '<a href="' + address(rocketryProject.url, root) + '">' + image(rocketryProject, root, 'hero-project-image', true) + '</a>',
    '<div><h3 id="featured-hydrazines">' + link(rocketryWriteup.title, rocketryProject.url, root) + '</h3>',
    '<p>2027 American Rocketry Challenge</p>',
    link('Practice launch video on LinkedIn', rocketryLaunchPost, root), '</div></aside>',
    '<p class="hero-honor"><a class="honor-link" href="' + address('honors/#nasa', root) + '">',
    awardTag(root), '<span>NASA Space Apps 2026</span></a></p>',
    '<ul class="hero-awards" aria-label="More honors">' + awardBadges + '</ul><div class="links">',
    social(true), link('GitHub', github, root), orcidLink(), '<span class="cv-spot">', link('CV', 'resume/', root, 'cv-button'),
    sketchedArrow('cv-arrow', 58, 38, 'M57 1V17Q57 31 43 31H2M8 25 2 31l6 6'), '</span>',
    '</div><p class="hero-email">' + link(email, 'mailto:' + email, root) + '</p>',
    '</div></div><p class="hero-facts"><span class="place">' + icon('pin', 15) + 'Frisco, Texas</span><span>Heritage High School</span></p>',
    '<img class="portrait" src="./assets/' + portrait.image + '" alt="' + escape(portrait.alt) + '" width="800" height="800" fetchpriority="high" decoding="async">',
    '<div class="hero-bio"><p>I compete in math and cryptography, study blood cell counts in R, and serve as a Civil Air Patrol cadet.</p>',
    '<p class="hero-education"><strong>Collin College</strong> · ' + escape(collinEducation) + '</p></div></div></header>',
    '<section class="section" id="math-notes" aria-labelledby="home-math-title"><div class="container"><div class="section-head"><h2 id="home-math-title">Math Notes</h2>',
    more('All math notes', mathNotesRoute, root), '</div>', listMathNotes(mathNotesByDate.slice(0, 2), root), '</div></section>',
    '<section class="section projects"><div class="container"><div class="section-head"><h2>Projects</h2>',
    more('All projects', 'projects/', root, 'more-head'), '</div>', grid(projects.filter(project => project !== rocketryProject), root, 'project'),
    more('See more projects', 'projects/', root, 'more-foot'), '</div></section>',
    '<section class="section home-research"><div class="container"><div class="section-head"><h2>Research internships</h2>',
    more('Research details', researchRoute, root), '</div>', entries(researchLinks, root, 'research-summary'), '</div></section>',
    '<div class="container split"><section class="home-writing"><div class="section-head"><h2>Write-ups</h2>',
    more('All write-ups', 'write-ups/', root), '</div>', writeups([slowColoringStudy, tenPinsProject, olympiadWriteup, modelingWriteup], root), '</section>',
    '<section class="home-certs"><div class="section-head"><h2>Certificates</h2>', more('View all', 'honors/#certificates', root, 'more-head'),
    '</div>', entries(credentials, root), more('See more certificates', 'honors/#certificates', root, 'more-foot'), '</section></div>',
    '<section class="section service"><div class="container"><div class="section-head"><div class="section-lead"><h2>Civil Air Patrol</h2>',
    '<p class="section-note">Cadet leadership and civic engagement</p></div>', more('All activities', capRoute, root, 'more-head'), '</div>',
    grid(capCards, root, 'service'), more('See more Civil Air Patrol', capRoute, root, 'more-foot'), '</div></section></main>',
    '<dialog class="artemis-launch" id="artemis-launch" aria-label="Artemis II" aria-describedby="launch-help" autofocus>',
    '<p id="launch-help" hidden>Press Space to pause or resume. Scroll up to rewind. Click away or press Escape to close.</p>',
    '<canvas role="img" aria-label="Artemis II flight"></canvas>',
    '<form method="dialog" class="launch-controls" hidden>',
    '<button class="launch-resume" aria-label="Resume launch" title="Resume launch" type="button">',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3v18l14-9z"/></svg></button>',
    '<input type="range" aria-label="Launch timeline" min="0" max="15000" step="10" value="0">',
    '<button aria-label="Close launch" title="Close launch">',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5"/></svg>',
    '</button></form></dialog><script type="module" src="' + root + 'assets/artemis-launch.js?v=' + launchVersion + '"></script>',
  ].join('');
  return { title: authorName, active: '', root, body: main, description: bio };
}

function pageIntro(title, intro = '') {
  return '<header class="page-intro"><h1>' + escape(title) + '</h1>' + (intro ? '<p>' + escape(intro) + '</p>' : '') + '</header>';
}

function page(title, active, root, body, description, extra = '', article) {
  return { title, active, root, description, article, body: '<main class="container inner ' + extra + '" id="content">' + body + '</main>' };
}

function missingPage() {
  // GitHub Pages can serve this file at any depth, including an old article URL.
  const root = '/';
  const title = 'Page not found';
  const message = 'This address may have changed. You can find my latest work and the archive below.';
  const body = pageIntro(title, message) + '<p class="links">' + link('Home', '', root)
    + link('Projects', 'projects/', root) + link('Write-ups', 'write-ups/', root)
    + link('Math Notes', mathNotesRoute, root) + '</p>';
  return page(title, '', root, body, message);
}

function mathNotesPage(root) {
  const content = pageIntro('Math Notes', 'I’ve collected 44 pages that credit or mention my work, including two entries in The Open Problems Project, a diary entry and a news announcement. Leaps in Bounds credits me with ' + newBounds + ' new bounds and lists 76 more separately. It also cites two of my notes for four covering bounds. OpenAI Codex helped develop the arguments, write the proofs and check the results.')
    + '<p class="links math-sources">' + link('Leaps in Bounds profile', leaps, root)
    + link('Recreational Mathematics on GitHub', recreationalMath, root) + link('Math preprints', 'write-ups/#preprints', root) + '</p>'
    + '<section id="open-source" aria-labelledby="math-results"><div class="section-head"><h2 id="math-results">Published contributions</h2>'
    + more('My ORCID record', orcid, root) + '</div>'
    + '<div role="search" class="note-search" hidden><label for="note-query">Search notes</label>'
    + '<input type="search" id="note-query" placeholder="Try Ramsey or pentacubes" autocomplete="off">'
    + '<span role="status"></span></div>' + listMathNotes(mathNotesByDate, root, true) + '</section>'
    + '<script src="' + root + 'assets/note-search.js?v=' + noteSearchVersion + '" defer></script>';
  return page('Math Notes', mathNotesRoute, root, content,
    'Manas Agarwal’s work on Ramsey numbers, determinants, the Heilbronn triangle problem, covering designs, knight’s tours, cube dissections and tilings, with links to proofs and results.', 'math-index');
}

function writingPage(root) {
  const posts = articles.map(({ item }) => item).filter(item => item !== slowColoringStudy);
  const content = pageIntro('Write-ups')
    + '<section id="preprints" aria-labelledby="preprint-title"><div class="section-head"><h2 id="preprint-title">Math preprints</h2>'
    + more('Math Notes', mathNotesRoute, root) + '</div>'
    + writeups([slowColoringStudy, modularInversions], root, true) + '</section>'
    + '<section id="articles" aria-labelledby="article-title"><div class="section-head"><h2 id="article-title">Projects and research</h2>'
    + more('Browse projects', 'projects/', root) + '</div>' + writeups(posts, root, true) + '</section>';
  return page('Write-ups', 'write-ups/', root, content,
    'Read Manas Agarwal’s math preprints and project write-ups on spacecraft, satellite imagery, student competitions and statistical modeling.', 'writing-index');
}

function projectPage(root) {
  const byPeriod = new Map();
  for (const project of projects) {
    const period = project.month ? `${project.year}-${String(project.month).padStart(2, '0')}` : String(project.year);
    if (!byPeriod.has(period)) byPeriod.set(period, []);
    byPeriod.get(period).push(project);
  }

  const monthAndYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const timeline = [...byPeriod].sort(([a], [b]) => b.localeCompare(a)).map(([period, items]) => {
    const id = 'year-' + period;
    const label = period.length === 4 ? period : monthAndYear.format(new Date(period + '-01T00:00:00Z'));
    return '<section class="year-section" aria-labelledby="' + id + '"><h2 class="year" id="' + id + '">' + label + '</h2>'
      + grid(items, root, 'project') + '</section>';
  }).join('');
  const researchDetails = research.map(role => '<article id="' + escape(role.id) + '"><h3>' + escape(role.title)
    + '</h3><p class="section-note">' + escape(role.note) + '</p><p>' + escape(role.summary)
    + '</p><p class="links">' + role.links.map(([label, href]) => link(label, href, root)).join('') + '</p></article>').join('');
  const content = pageIntro('Projects') + timeline
    + '<section class="research-section" id="research" aria-labelledby="research-title"><h2 id="research-title">Research internships</h2>'
    + '<div class="research-details">' + researchDetails + '</div></section>';
  return page('Projects', 'projects/', root, content,
    'Explore Manas Agarwal’s aerospace and software projects, from the Meridian 26 freighter to Hullo, and his research at UW–Madison and Strathclyde.', 'project-index');
}

function showcase(items, root) {
  return '<div class="showcase">' + items.map(item => {
    const imageClass = item.logo ? 'showcase-image showcase-logo' : 'showcase-image';
    const visual = item.image ? artwork(item, root, imageClass) : '';
    const media = visual && item.photoCaption
      ? '<figure class="showcase-photo"><a href="' + address('assets/' + item.image, root)
        + '" aria-label="' + escape('View full-size image (' + item.photoCaption + ')') + '">' + visual + '</a><figcaption>'
        + escape(item.photoCaption) + '</figcaption></figure>'
      : visual;
    const layout = media ? 'showcase-item' : 'showcase-item showcase-item--text';
    const heading = '<h2>' + escape(item.title) + '</h2>';
    const title = item.brandLogo ? '<div class="showcase-heading">'
      + image({ image: item.brandLogo, alt: '' }, root, 'showcase-brand-logo') + heading + '</div>' : heading;
    const links = item.links.length
      ? '<p class="links">' + item.links.map(([label, href]) => link(label, href, root)).join('') + '</p>'
      : '';
    return '<article class="' + layout + '" id="' + escape(item.id) + '">' + media + '<div>' + title
      + '<p class="section-note">' + escape(item.note) + '</p><p class="description">' + escape(item.summary)
      + '</p>' + links + '</div></article>';
  }).join('') + '</div>';
}

function campusPage(root) {
  return page('Campus Life', campusRoute, root, pageIntro('Campus Life', 'Athletics, orchestra, and student leadership at Heritage High School.')
    + showcase(campus, root), 'Manas Agarwal runs cross country and track, serves as an orchestra media officer and represents Heritage High School on the Frisco ISD Student Advisory Council.');
}

function capPage(root) {
  const intro = 'I’m a Texas Wing cadet serving as Civic Committee vice chair, Bravo Flight Sergeant, and Public Affairs NCO.';
  return page('Civil Air Patrol', capRoute, root, pageIntro('Civil Air Patrol', intro) + showcase(civilAirPatrol, root),
    'Manas Agarwal’s experiences as a Texas Wing Civil Air Patrol cadet, from summer encampment to speaking at the Collin College Board of Trustees meeting.');
}

function servicePage(root) {
  const related = '<p class="links service-crosslink"><a class="text-link" id="cap-page" href="' + address(capRoute, root)
    + '">Civil Air Patrol activities</a>' + link('Frisco ISD student leadership', campusRoute + '#ssac', root) + '</p>';
  return page('Service', 'service/', root, pageIntro('Service') + showcase(service, root) + related
    + '<script src="' + root + 'assets/service-links.js" defer></script>',
    'Manas Agarwal founded Keep Our City Clean in Frisco, Texas. His volunteer work also includes tutoring, teaching English and coaching taekwondo.', 'service-index');
}

function honorsPage(root) {
  const highlighted = honors.filter(award => award.highlight);
  const otherAwards = honors.filter(award => !award.highlight);
  const feature = '<section class="featured-honor" id="nasa"><div><h2>NASA Space Apps</h2><p class="section-note">'
    + link('Hullo', hullo, root) + ' · Heritage Coyotes · 2026</p><p class="award-line">' + awardTag(root)
    + awardLogo('nasa-space-apps-logo.svg', 'NASA International Space Apps Challenge', root) + '</p>'
    + '<p>I built Hullo with ' + escape(collaborators) + ' for NASA Space Apps’ “Abandoned but Not Forgotten” challenge. The site uses NASA data to tell the stories of hardware people have left in space.</p><p class="links">'
    + link('Global Nominees', nasa, root) + link('Hullo write-up', 'write-ups/hullo/', root) + '</p></div>'
    + '<a href="' + hullo + '" class="featured-image">' + artwork(hulloProject, root, 'showcase-image') + '</a></section>';
  return page('Honors', 'honors/', root, pageIntro('Honors')
    + '<section class="featured-awards" aria-labelledby="selected-honors"><h2 id="selected-honors">Selected honors</h2>'
    + entries(highlighted, root, 'honor-rows honor-highlights') + '</section>' + feature
    + '<section class="honor-group"><h2>Other awards</h2>' + entries(otherAwards, root, 'honor-rows') + '</section>'
    + '<section class="honor-group" id="certificates"><h2>Certificates</h2>' + entries(credentials, root, 'credential-rows', true) + '</section>',
    'Manas Agarwal’s honors include international gold medals in math and cryptography. His team’s project Hullo was a NASA Space Apps Global Nominee.');
}

const articles = [
  {
    item: slowColoringStudy,
    links: [['Math Notes', mathNotesRoute], ['Recreational Mathematics', recreationalMath]],
  },
  {
    item: tenPinsProject,
    coverLink: ['Explore Ten Pins in 3D', tenPinsSite],
    galleryTitle: 'One round in the practice archive',
    gallery: [
      {
        image: 'ten-pins-placement.jpg',
        alt: 'A dark road map of Dallas–Fort Worth with ten numbered pins spread across the region',
        caption: 'Before the reveal, the map shows roads, place names and where the satellite has usable readings.',
      },
      {
        image: 'ten-pins-reveal.jpg',
        alt: 'Predicted surface temperatures on a 3D map, alongside a score of 1.28 degrees Celsius',
        caption: 'These ten sites missed by an average of 1.28 °C on August 8, 2025. This example round is separate from the algorithm comparison.',
      },
    ],
    links: [...tenPinsProject.links, ['Paper (PDF)', tenPinsSite + 'data/ten-pins.pdf'], ['DFW Heat Atlas', heatAtlasSite]],
  },
  {
    item: heatAtlasProject,
    coverLink: ['Explore the interactive 3D map', heatAtlasSite],
    links: [...heatAtlasProject.links, ['Sources and credits', heatAtlasSite + 'methods.html#credits']],
  },
  {
    item: orbitLabProject,
    coverLink: ['Follow the descent in 3D', orbitLabSite],
    links: orbitLabProject.links,
  },
  {
    item: eolwallProject,
    video: eolwallDemo,
    links: [['Open EOLwall', eolwallSite], ['Project team', eolwallSite + '#team']],
  },
  {
    item: meridian26Project,
    galleryTitle: 'Aircraft and cargo layout',
    gallery: [
      {
        image: 'meridian-26-openvsp.webp',
        alt: 'OpenVSP wireframe of the revised Meridian 26 showing the wings, tail, and engine locations',
        caption: 'The revised aircraft in OpenVSP, from the engineering notebook.',
      },
      {
        image: 'meridian-26-cargo-cutaway.webp',
        alt: 'Side cutaway of the freighter showing the fuel tanks above the rows of containers',
        caption: 'The four roof tanks sit above the cargo deck.',
      },
      {
        image: 'meridian-26-cargo-loader.webp',
        alt: 'Cargo loader lifting a container to the freighter’s side door',
        caption: 'Both lanes of containers share one side door.',
      },
    ],
    links: [...meridian26Project.links, ['NASA design challenge', 'https://www.nasa.gov/aeronautics/aeronautics-stem/2026-2027-dwu-high-school-engineering-challenge/']],
  },
  {
    item: clearPathProject,
    video: clearPathDemo,
    links: [['GitHub repository', clearPathRepository], ['Demo walkthrough', clearPathRepository + '/blob/master/DEMO.md'], ['Testing notes', clearPathRepository + '/blob/master/TESTING.md']],
  },
  { item: olympiadWriteup, links: [['Official individual results', olympiad], ['Problem 2', 'https://nsucrypto.nsu.ru/archive/2026/round/1/section/1/task/2/']] },
  { item: hulloWriteup, links: [['Visit Hullo', hullo], ['Mission data sources', hullo + 'sources/'], ['Classroom worksheets', hullo + 'classroom/'], ['Global Nominees', nasa], ['LinkedIn post', post('7534434095720747008')]] },
  {
    item: shadyWriteup,
    galleryTitle: 'The tennis courts at 2:30 p.m. on August 24, 2026',
    compareGallery: true,
    gallery: [
      {
        image: 'shady-courts-existing.jpg',
        alt: 'Overhead view of Heritage’s tennis courts with a dotted line leading to shade from trees along the edge',
        caption: 'Existing shade. The dotted route covers about 90 feet to the nearest shade in the model.',
      },
      {
        image: 'shady-courts-sail.jpg',
        alt: 'Closer view of the Heritage tennis courts with a proposed shade sail casting a shadow across the playing surface',
        caption: 'Proposed sail. The canopy casts a new shadow across the courts at the same modeled time.',
      },
    ],
    links: [['Open Shady', shady], ['Heritage case study', shadyCaseStudy], ['Model sources', shady + 'sources/']],
  },
  {
    item: rocketryWriteup,
    coverLink: ['View the Mock 1 design sheet (PDF)', 'assets/hydrazines-mock-1.pdf'],
    video: {
      id: 'practice-launch-video',
      title: 'Practice launch video',
      postUrl: rocketryLaunchPost,
    },
    galleryTitle: 'CAD views',
    gallery: [
      {
        image: 'hydrazines-assembled.png',
        alt: 'Assembled CAD model of the Heritage Hydrazines’ Prototype A rocket',
        caption: 'Assembled model, Heritage Hydrazines CAD',
      },
      {
        image: 'hydrazines-exploded.png',
        alt: 'Exploded CAD model of Prototype A with the body and internal parts separated',
        caption: 'Exploded assembly, Heritage Hydrazines CAD',
      },
      {
        image: 'hydrazines-cutaway.png',
        alt: 'Cutaway CAD model of Prototype A showing the two eggs inside the rocket',
        caption: 'Cutaway, Heritage Hydrazines CAD',
      },
    ],
    links: [['American Rocketry Challenge', americanRocketryChallenge], ['2027 competition rules', 'https://www.rocketrychallenge.org/resource/2027-american-rocketry-challenge-rules/']],
  },
  { item: foreignWriteup, links: [['Read the working paper on SSRN', ssrn]] },
  { item: modelingWriteup, galleryTitle: 'Illustrative blood cell distributions', gallery: [{
    image: 'blood-cell-density-simulated.png',
    alt: 'Eight simulated density contour plots of age and white blood cell shares, grouped by cell type and sex',
    caption: 'Simulated white blood cell shares. Each column uses matching axes for the female and male panels.',
  }], links: [['R project on GitHub', 'https://github.com/lostden/wbc-mixed-models-r'], ['Full-size simulated figure', 'https://github.com/lostden/wbc-mixed-models-r/blob/main/figures/contour_overview.png'], ['Dr. Didier Devaurs', 'https://www.strath.ac.uk/staff/devaursdidierdr/'], ['Research experience on LinkedIn', linkedin]] },
];

function videoTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

function captions(video) {
  const time = seconds => new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23);
  const cues = video.transcript.flatMap(([speaker, ...lines]) =>
    lines.map(([start, text], i) => ({ start, text: (i === 0 ? speaker + ': ' : '') + text })));
  // Keep optional captions above the subtitles already present in the footage.
  return 'WEBVTT\n\n' + cues.map(({ start, text }, i) => {
    const end = cues[i + 1]?.start ?? video.speechEnd;
    if (end <= start) throw new Error('Invalid cue order for ' + video.id);
    return time(start) + ' --> ' + time(end) + ' line:5%\n' + escape(text) + '\n';
  }).join('\n');
}

function transcript(video, root) {
  const paragraphs = video.transcript.map(([speaker, ...lines]) => {
    const start = lines[0][0];
    return '<p><a class="text-link" data-seconds="' + start + '" href="' + address(video.src + '#t=' + start, root)
      + '" aria-label="Play ' + escape(speaker) + ' at ' + videoTime(start) + '">' + videoTime(start) + '</a> '
      + '<strong>' + escape(speaker) + '</strong> · ' + escape(lines.map(([, text]) => text).join(' ')) + '</p>';
  });
  return '<details class="transcript"><summary>Read the transcript</summary>'
    + '<p class="section-note">Lightly edited for clarity. Select a time to play from that point.</p>'
    + paragraphs.join('') + '</details><script src="' + root + 'assets/transcript.js?v=' + transcriptVersion + '" defer></script>';
}

function articleVideo(video, root) {
  if (!video) return '';
  const title = escape(video.title);
  const media = video.src
    ? '<video controls playsinline preload="metadata" style="display:block;width:100%;height:auto" aria-label="' + title + '" width="' + video.width + '" height="' + video.height
      + '" poster="' + address(video.poster, root) + '"><source src="' + address(video.src, root) + '" type="video/mp4">'
      + '<track kind="captions" src="' + root + 'assets/' + video.id + '.vtt" srclang="en" label="English"></video><p>'
      + link('Open demo video (MP4)', video.src, root) + '</p>' + transcript(video, root)
    : '<p>' + link('Watch on LinkedIn', video.postUrl, root) + ' (sign-in may be required)</p>';
  return '<section class="article-video" id="' + escape(video.id) + '"><h2>' + title + '</h2>' + media + '</section>';
}

function paperList(papers, root) {
  if (!papers) return '';
  const entries = papers.map(([title, repository, file, note]) => {
    const url = github + '/' + repository;
    return '<li><h3>' + escape(title) + '</h3><p>' + escape(note) + '</p><p class="links">'
      + '<a class="text-link" href="' + address(url + '/blob/main/paper/' + file + '.pdf', root)
      + '" aria-label="Paper (PDF) · ' + escape(title) + '">Paper (PDF)</a>'
      + '<a class="text-link" href="' + address(url, root) + '" aria-label="Lean proofs and code · '
      + escape(title) + '">Lean proofs and code</a></p></li>';
  });
  return '<section class="paper-list" id="papers"><h2>Preprints and proofs</h2><ol>'
    + entries.join('') + '</ol></section>';
}

function articlePage(article, root) {
  const { item, coverLink, video, galleryTitle, gallery, compareGallery, links } = article;
  const { lead, sections, papers } = writeupContent[item.id];
  const coverImage = !video?.src && (item.image || item.paperTitle) ? artwork(item, root, 'article-image') : '';
  const visual = item.projectUrl && coverImage
    ? '<a href="' + address(item.projectUrl, root) + '">' + coverImage + '</a>' : coverImage;
  const coverCaption = coverLink ? '<p class="article-image-link">' + link(...coverLink, root) + '</p>' : '';
  const galleryMarkup = gallery ? '<section><h2>' + escape(galleryTitle) + '</h2><div class="article-gallery'
    + (compareGallery ? ' article-gallery-comparison' : '') + '">' + gallery.map(view =>
    '<figure><a href="' + address('assets/' + view.image, root) + '" aria-label="' + escape('View full-size ' + view.alt)
    + '">' + image(view, root) + '</a><figcaption>' + escape(view.caption) + '</figcaption></figure>').join('') + '</div></section>' : '';
  const content = link('All write-ups', 'write-ups/', root, 'text-link back') + pageIntro(item.title, item.subtitle ?? item.note)
    + '<p class="byline">By <a href="' + root + '" rel="author">' + escape(authorName) + '</a> · ' + escape(item.date)
    + (papers ? ' · <a class="text-link" href="#papers">Jump to preprints</a>' : '') + '</p>'
    + (item.collaborators ? '<p class="byline">Project with ' + escape(item.collaborators) + '</p>' : '')
    + '<p class="article-lead">' + escape(lead) + '</p>' + visual + coverCaption
    + sections.map(([heading, ...paragraphs]) => '<section class="article-section"><h2>' + escape(heading) + '</h2>'
      + paragraphs.map(paragraph => '<p>' + escape(paragraph) + '</p>').join('') + '</section>').join('')
    + articleVideo(video, root) + galleryMarkup + paperList(papers, root)
    + '<p class="links article-links">' + links.map(([label, href]) => link(label, href, root)).join('') + '</p>';
  return page(item.title, 'write-ups/', root, content, item.summary ?? item.note, 'article', article);
}

function resume(root) {
  function section(title, items) {
    const rows = items.map(([label, text, href]) => {
      const name = href ? link(label, href, root) : escape(label);
      return '<li><strong>' + name + '</strong> · ' + escape(text) + '</li>';
    });
    return '<section class="resume-section"><h2>' + escape(title) + '</h2><ul class="resume-items">' + rows.join('') + '</ul></section>';
  }

  const overview = section('Education', [
    ['Heritage High School', 'Frisco, Texas · Class of 2028'],
    ['Collin College', collinEducation + ' (dual credit)'],
  ]) + section('Research internships', research.map(role =>
    [role.title, role.note + '. ' + role.summary, 'projects/#' + role.id]))
    + section('Mathematics', [
      ['Recreational Mathematics', 'Leaps in Bounds credits ' + newBounds + ' new bounds. Worked with OpenAI Codex on proofs, constructions and verification.', mathNotesRoute],
      [slowColoringStudy.title, 'Directed ' + coloringStudyCount + ' graph theory studies. OpenAI Codex developed the arguments, drafted the preprints and formalized the results in Lean.', slowColoringStudy.url],
      [modularInversions.title, 'Zenodo preprint and Lean proof, developed with OpenAI Codex.', 'write-ups/#' + modularInversions.id],
    ]) + section('Projects', projects.map(project => [project.title, project.cv ?? project.summary, project.url]));

  const activities = section('Honors', [
    ['NASA Space Apps Global Nominee', 'Heritage Coyotes · Hullo · 2026', 'honors/#nasa'],
    ...honors.map(award => [award.title, award.cv ?? award.note, 'honors/#' + award.id]),
  ]) + section('Campus life', campus.map(item => [item.title, item.note, campusRoute + '#' + item.id]))
    + section('Civil Air Patrol and service', [
      ['Civil Air Patrol', 'Civic Committee vice chair, Bravo Flight Sergeant and Public Affairs NCO. Spoke to the Collin College Board of Trustees.', capRoute],
      ...service.map(item => [item.title, item.note + (item.cv ? '. ' + item.cv : ''), 'service/#' + item.id]),
    ]) + section('Certificates', credentials.map(item => [item.title, item.note, 'assets/' + item.image]));

  const content = '<div class="resume-heading">' + pageIntro(authorName, 'Frisco, Texas')
    + '<button class="cv-button print-button" type="button" id="print-resume" hidden>Print or save PDF</button></div>'
    + '<p class="links resume-contact">' + link(email, 'mailto:' + email, root)
    + link(new URL(siteUrl).hostname, '', root) + link('LinkedIn', linkedin, root)
    + link('GitHub', github, root) + orcidLink(true) + '</p>'
    + overview + '<div class="resume-activities"><p class="print-heading" aria-hidden="true">'
    + escape(authorName) + ' · ' + new URL(siteUrl).hostname + '</p>' + activities + '</div>'
    + '<script src="' + root + 'assets/print.js?v=' + printVersion + '" defer></script>';
  return page('CV', 'resume/', root, content,
    'Manas Agarwal’s CV covers education, research internships, math preprints, aerospace and software projects, honors and community service.', 'article resume');
}

const pages = {
  '': home(),
  'projects': projectPage('../'),
  'math-notes': mathNotesPage('../'),
  'write-ups': writingPage('../'),
  'campus-life': campusPage('../'),
  'civil-air-patrol': capPage('../'),
  'service': servicePage('../'),
  'honors': honorsPage('../'),
  'resume': resume('../'),
};

for (const article of articles) {
  const route = article.item.url.replace(/\/$/, '');
  pages[route] = articlePage(article, '../../');
  if (article.video?.transcript) {
    await writeFile(join('docs/assets', article.video.id + '.vtt'), captions(article.video));
  }
}

// The output folders, canonical links and sitemap all use the same routes.
const urls = [];
for (const [folder, data] of Object.entries(pages)) {
  const url = new URL(folder ? folder + '/' : '', siteUrl).href;
  urls.push(url);
  const destination = join('docs', folder);
  await mkdir(destination, { recursive: true });
  await writeFile(join(destination, 'index.html'), document(url, data));
}

await writeFile('docs/404.html', document('', missingPage()));

await writeFile('docs/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => '  <url><loc>' + escape(url) + '</loc></url>'),
  '</urlset>',
  '',
].join('\n'));
await writeFile('docs/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + siteUrl + 'sitemap.xml\n');

await writeFile('docs/assets/mark.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect x="0.5" y="0.5" width="35" height="35" rx="5" fill="#1d1b18"/><text x="18" y="23" fill="#f2efe8" font-family="system-ui,sans-serif" font-size="15" font-weight="650" text-anchor="middle">MA</text></svg>');
const legacyCapAnchors = civilAirPatrol.map(activity => '#' + activity.id);
await writeFile('docs/assets/service-links.js', [
  'if (' + JSON.stringify(legacyCapAnchors) + '.includes(window.location.hash)) {',
  "  window.location.replace(document.getElementById('cap-page').href + window.location.hash);",
  '}',
  '',
].join('\n'));
await writeFile('docs/assets/cards.js', [
  "// When previewing files directly, there is no server to resolve directory links.",
  "if (location.protocol === 'file:') {",
  "  for (const link of document.links) {",
  "    if (link.protocol === 'file:' && link.pathname.endsWith('/')) link.pathname += 'index.html';",
  "  }",
  "}",
  "",
  "for (const card of document.querySelectorAll('[data-card]')) {",
  "  const button = card.querySelector('.card-hint');",
  "  button.hidden = false;",
  "  button.addEventListener('click', () => {",
  "    const open = button.getAttribute('aria-expanded') === 'true';",
  "    button.setAttribute('aria-expanded', String(!open));",
  "    card.classList.toggle('card-open', !open);",
  "  });",
  "  card.addEventListener('keydown', event => {",
  "    if (event.key === 'Escape' && card.classList.contains('card-open')) {",
  "      button.setAttribute('aria-expanded', 'false');",
  "      card.classList.remove('card-open');",
  "      button.focus();",
  "    }",
  "  });",
  "}",
  "",
].join('\n'));



