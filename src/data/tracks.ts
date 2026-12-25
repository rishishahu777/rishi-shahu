export interface TrackItem {
  id: string;
  videoId: string;
  title: string;
  artist: string;
  bpm: number;
  durationSec: number;
  frequencyLabel: string;
}

export const TRACKS: TrackItem[] = [
  {
    id: 'lose-my-mind',
    videoId: 'VJxppgsHjF8',
    title: 'Lose My Mind',
    artist: 'Don Toliver · Doja Cat',
    bpm: 110,
    durationSec: 210, // 3:30
    frequencyLabel: '108.0 FM',
  },
  {
    id: 'all-the-stars',
    videoId: 'JQbjS0_ZfJ0',
    title: 'All The Stars',
    artist: 'Kendrick Lamar · SZA',
    bpm: 97,
    durationSec: 232, // 3:52
    frequencyLabel: '104.7 FM',
  },
];
