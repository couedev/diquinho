export type AppVideo = {
  id: string;
  platform: "tiktok" | "youtube";
  creator: string;
  title: string;
  poster: string;
};

const pngPosters = new Set([
  "7558106676168002829",
  "7465648430782926085",
  "7679172915752930573",
  "7598624402267213078",
]);

const tiktokVideos: AppVideo[] = [
  { id: "7400852686901366022", creator: "@emanoelr2d2" },
  { id: "7558106676168002829", creator: "@dish_by_david" },
  { id: "7465648430782926085", creator: "@cervejalucania" },
  { id: "7634219896641080596", creator: "@araujoluno" },
  { id: "7548023794733042949", creator: "@umpoucodarussia" },
  { id: "6986866299741719813", creator: "@sp..andrea" },
  { id: "7691215744675138849", creator: "@alessandroromano1977" },
  { id: "7667705449625472269", creator: "@imaraik" },
  { id: "7588909647713651975", creator: "@claudiasouzanutri" },
  { id: "7448746450919410949", creator: "@bandjornalismo" },
  { id: "7546698656854969614", creator: "@robbsfilms" },
  { id: "6903172650865102082", creator: "@evandro1976" },
  { id: "7679172915752930573", creator: "@dish_by_david" },
  { id: "7341776695667510533", creator: "@receitasfitness0263" },
  { id: "7598624402267213078", creator: "@greybeard.rewild" },
  { id: "7656487957003570454", creator: "@polishfoodies" },
].map(({ id, creator }) => ({
  id,
  creator,
  platform: "tiktok",
  title: `Vídeo de ${creator}`,
  poster: `/videos/${id}.${pngPosters.has(id) ? "png" : "jpg"}`,
}));

const youtubeVideos: AppVideo[] = [
  { id: "G3uKaMe-UV4", creator: "Hidromelier", title: "Kvass: a cerveja medieval de pão" },
  { id: "QhmBm7X0VYA", creator: "Cerveja Lucânia", title: "Conheça o kvass" },
  { id: "hABWLM4YZ0s", creator: "DaBoRo Home", title: "Kvass caseiro rápido" },
  { id: "543rT8RaLnI", creator: "Innusya's Home Kitchen", title: "Kvass de beterraba para borscht" },
  { id: "YqFQ4pcTjmg", creator: "BalkHan Kitchen", title: "Kvass caseiro de pão de centeio" },
  { id: "WIqv-xQCXNY", creator: "Esquimovivo", title: "Como fazer kvass de beterraba" },
  { id: "CUVhsPWm8B0", creator: "Катюша Готовит", title: "Kvass em 3 horas" },
].map(({ id, creator, title }) => ({
  id,
  creator,
  title,
  platform: "youtube",
  poster: `/videos/${id}.jpg`,
}));

export const appVideos: AppVideo[] = youtubeVideos.flatMap((video, index) => [
  video,
  ...tiktokVideos.slice(index * 2, index * 2 + 2),
]).concat(tiktokVideos.slice(youtubeVideos.length * 2));
