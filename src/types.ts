export type ChapterId =
  | 'entrance'
  | 'story'
  | 'garden'
  | 'roasting'
  | 'letters'
  | 'games'
  | 'secret'
  | 'finale';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  title: string;
  subtitle: string;
  estimatedMinutes: string;
  accent: string;
  mapPosition: { x: number; y: number }; // percentage on the illustrated map SVG
  iconName:
    | 'door'
    | 'book'
    | 'camera'
    | 'flame'
    | 'mail'
    | 'gamepad'
    | 'sparkles'
    | 'sunset';
  isSecret?: boolean;
}

export type PhotoCollectionId =
  | 'all'
  | 'favourite-moments'
  | 'random-memories'
  | 'silly-photographs'
  | 'beautiful-days'
  | 'adventures'
  | 'screenshots-conversations'
  | 'special-occasions'
  | 'favourite-pictures-of-you'
  | 'pictures-that-make-me-smile'
  | 'unforgettable-moments';

export interface PhotoCollection {
  id: PhotoCollectionId;
  label: string;
  description: string;
  tint: string;
}

export interface PhotoItem {
  id: string;
  /** Path relative to /public, e.g. "./photos/memories/photo-01.jpg" */
  src: string;
  title: string;
  caption: string;
  date: string;
  /** One or more collection IDs from PhotoCollectionId */
  category: Exclude<PhotoCollectionId, 'all'>;
  story: string;
  personalNote?: string;
  featured?: boolean;
  /** Optional aspect hint for masonry balance */
  aspect?: 'portrait' | 'landscape' | 'square';
  /** Pastel placeholder hue when actual photo file has not been added yet */
  placeholderTone?: 'blush' | 'lavender' | 'butter' | 'sage' | 'cream';
  /** Optional tag for Secret Room photos */
  secret?: boolean;
}

export interface VideoItem {
  id: string;
  /** Path relative to /public, e.g. "./photos/clip.mp4" */
  src: string;
  title: string;
  caption: string;
  date: string;
  sizeLabel?: string;
}

export interface StoryMilestone {
  id: string;
  chapterLabel: string;
  title: string;
  date: string;
  location?: string;
  shortPreview: string;
  story: string;
  handwrittenNote: string;
  surpriseMessage?: string;
  photoId?: string;
  illustrationTone: 'blush' | 'lavender' | 'sage' | 'butter';
  symbol: 'star' | 'heart' | 'coffee' | 'music' | 'map' | 'flower' | 'sparkle' | 'moon';
}

export interface ComplaintCard {
  id: string;
  caseNumber: string;
  title: string;
  evidence: string;
  verdict: string;
  severity: 'Critical' | 'Extreme' | 'Unforgivable' | 'Surprisingly Cute';
}

export interface PretendHateItem {
  id: string;
  whatYouDo: string;
  whatISay: string;
  whatIActuallyThink: string;
}

export interface LikelyToQuestion {
  id: string;
  prompt: string;
  likelyAnswer: 'her' | 'me' | 'both';
  explanation: string;
}

export interface ReportStat {
  id: string;
  label: string;
  score: number; // 0-100 (or >100 for comedic effect, capped visually)
  displayValue: string;
  note: string;
  color: string;
}

export interface LoveLetter {
  id: string;
  title: string;
  sealColor: 'rose' | 'lavender' | 'sage' | 'butter' | 'plum';
  subtitle: string;
  salutation: string;
  paragraphs: string[];
  postscript: string;
  handwrittenLine: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  reactionCorrect: string;
  reactionWrong: string;
}

export interface WhoSaidItItem {
  id: string;
  quote: string;
  contextHint: string;
  answer: 'her' | 'me';
  explanation: string;
}

export interface ThisOrThatItem {
  id: string;
  optionA: string;
  optionB: string;
  myGuessNote: string;
}

export interface RapidFireItem {
  id: string;
  question: string;
  options: string[];
  tutuNote: string;
}

export interface VisionBoardItem {
  id: string;
  title: string;
  category: 'Spiritual & Travel' | 'Abundance & Health' | 'Princess Treatment' | 'Growth & Skills';
  note: string;
  tone: 'blush' | 'lavender' | 'butter' | 'sage';
}

export interface SecretEgg {
  id: string;
  title: string;
  clue: string;
  type: 'message' | 'compliment' | 'photo' | 'letter' | 'voucher' | 'joke';
  content: string;
  subtext?: string;
  photoId?: string;
}

export interface BucketListItem {
  id: string;
  text: string;
  category: 'Adventure' | 'Cozy' | 'Food' | 'Silly' | 'Someday';
  defaultDone?: boolean;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  /** Path relative to /public, e.g. "./music/our-song.mp3" */
  src: string;
  note: string;
}

export interface ProgressState {
  visitedChapters: ChapterId[];
  completedChapters: ChapterId[];
  foundEggs: string[];
  unlockedSecretHint: boolean;
  favoritePhotoIds: string[];
  openedLetters: string[];
  bucketChecked: string[];
  customBucketItems: BucketListItem[];
  lastChapter: ChapterId;
  doorOpened: boolean;
}
