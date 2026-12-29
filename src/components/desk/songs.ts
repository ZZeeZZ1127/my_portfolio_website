/** The three records on the desk. */
export const SONGS = [
  { id: "sunny", title: "晴天", artist: "Jay Chou", hanzi: "周杰伦", href: "https://open.spotify.com/track/5pIcwtJYNJx93l420oR2Vm" },
  { id: "story", title: "将故事写成我们", artist: "JJ Lin", hanzi: "林俊杰", href: "https://open.spotify.com/track/3APYQVgmEDZ6sPbpLo7Hog" },
  { id: "road", title: "后会无期", artist: "Xu Liang & Silence Wang", hanzi: "徐良、汪苏泷", href: "https://open.spotify.com/track/190aXgVr86gjw4O4jUlhGo" },
] as const;

export type SongId = (typeof SONGS)[number]["id"];
