export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  coverImageUrl: string;
  audioUrl: string;
  lyrics: string | null;
}
