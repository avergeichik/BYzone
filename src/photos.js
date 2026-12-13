const BASE = import.meta.env.BASE_URL;

// One line per photo, in the order `npm run images` numbers them: the filter it
// belongs to, then alt text that describes what the photo actually shows.
export const PHOTOS = [
  ['windows', 'White bay window with a sloped seat board on a painted brick bungalow'],
  ['doors', 'Black sliding patio door opening onto a wooden deck'],
  ['doors', 'Dark grey sunroom addition with wide sliding glass doors onto a deck'],
  ['doors', 'White sliding patio door set into a stucco wall above a deck'],
  ['doors', 'Black front door with glass panels and a transom in a red brick entryway'],
  ['doors', 'Grey panelled front door with a sidelight and transom in a brick entry'],
  ['doors', 'Black front door with sidelights and a transom under a covered porch'],
  ['windows', 'White bay window with red trim on a light grey home exterior'],
  ['windows', 'White triple slider window on a red and grey panelled wall'],
  ['windows', 'Interior view of a white bay window looking out onto an open field'],
  ['doors', 'Blue-grey front door with a sidelight and transom on a white porch'],
  ['basement', 'Black basement egress window set into a new window well'],
  ['windows', 'Interior corner windows with black frames looking onto a garden'],
  ['windows', 'Black triple casement window in beige siding on a gable wall'],
  ['basement', 'White basement window set into a brick and concrete foundation'],
  ['doors', 'Blue-grey craftsman front door with a decorative glass panel in red brick'],
  ['windows', 'Black arched-top triple window on a brick gable wall'],
  ['basement', 'Interior view of a white bay window in a basement under renovation'],
].map(([category, alt], i) => {
  const name = `gallery-${String(i + 1).padStart(2, '0')}.webp`;
  return { category, alt, thumb: `${BASE}gallery/thumb/${name}`, full: `${BASE}gallery/full/${name}` };
});
