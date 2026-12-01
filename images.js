const imageNames = [
  ...Array.from({ length: 27 }, (_, index) => `IMG_${8106 + index}.JPG`),
  'IMG_8134.JPG',
  ...Array.from({ length: 15 }, (_, index) => `IMG_${8135 + index}.JPG`),
  ...Array.from({ length: 49 }, (_, index) => `IMG_${8151 + index}.JPG`)
];
const musicTracks = [1, 3, 5, 7, 9];
const images = imageNames.map((name, index) => ({
  name,
  path: `img/Select/${name}`,
  number: index + 1,
  music: `music/track${musicTracks[index % musicTracks.length]}.mp3`
}));
