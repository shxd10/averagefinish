import type { Record, Track, Cup, Category, TrackLeaderboard, User } from './models';

export const mode = [
	{ id: 1, slug: '3lap', name: '3lap' },
	{ id: 2, slug: 'flap', name: 'Flap' },
];
export type Mode = (typeof mode)[number]['slug'];

export const category: Category[] = [
	{ id: 1, slug: 'ur', name: 'Unrestricted' },
	{ id: 2, slug: 'nu', name: 'No-Ultra' },
	{ id: 3, slug: 'ng', name: 'No-Glitch' },
];

export const cups: Cup[] = [
	{ id: 1, slug: 'mushroom', name: 'Mushroom' },
	{ id: 2, slug: 'flower', name: 'Flower' },
	{ id: 3, slug: 'star', name: 'Star' },
	{ id: 4, slug: 'special', name: 'Special' },
	{ id: 5, slug: 'shell', name: 'Shell' },
	{ id: 6, slug: 'banana', name: 'Banana' },
	{ id: 7, slug: 'leaf', name: 'Leaf' },
	{ id: 8, slug: 'lightning', name: 'Lightning' },
];

export const tracks: Track[] = [
	{ id: 1, cup_id: 1, slug: 'lc', name: 'Luigi Circuit' },
	{ id: 2, cup_id: 1, slug: 'mmm', name: 'Moo Moo Meadows' },
	{ id: 3, cup_id: 1, slug: 'mg', name: 'Mushroom Gorge' },
	{ id: 4, cup_id: 1, slug: 'tf', name: 'Toad’s Factory' },

	{ id: 5, cup_id: 2, slug: 'mc', name: 'Mario Circuit' },
	{ id: 6, cup_id: 2, slug: 'cm', name: 'Coconut Mall' },
	{ id: 7, cup_id: 2, slug: 'dks', name: 'DK Summit' },
	{ id: 8, cup_id: 2, slug: 'wgm', name: 'Wario’s Gold Mine' },

	{ id: 9, cup_id: 3, slug: 'dc', name: 'Daisy Circuit' },
	{ id: 10, cup_id: 3, slug: 'kc', name: 'Koopa Cape' },
	{ id: 11, cup_id: 3, slug: 'mt', name: 'Maple Treeway' },
	{ id: 12, cup_id: 3, slug: 'gv', name: 'Grumble Volcano' },

	{ id: 13, cup_id: 4, slug: 'ddr', name: 'Dry Dry Ruins' },
	{ id: 14, cup_id: 4, slug: 'mh', name: 'Moonview Highway' },
	{ id: 15, cup_id: 4, slug: 'bc', name: 'Bowser’s Castle' },
	{ id: 16, cup_id: 4, slug: 'rr', name: 'Rainbow Road' },

	{ id: 17, cup_id: 5, slug: 'rpb', name: 'GCN Peach Beach' },
	{ id: 18, cup_id: 5, slug: 'ryf', name: 'DS Yoshi Falls' },
	{ id: 19, cup_id: 5, slug: 'rgv2', name: 'SNES Ghost Valley 2' },
	{ id: 20, cup_id: 5, slug: 'rmr', name: 'N64 Mario Raceway' },

	{ id: 21, cup_id: 6, slug: 'rsl', name: 'N64 Sherbet Land' },
	{ id: 22, cup_id: 6, slug: 'rsgb', name: 'GBA Shy Guy Beach' },
	{ id: 23, cup_id: 6, slug: 'rds', name: 'DS Delfino Square' },
	{ id: 24, cup_id: 6, slug: 'rws', name: 'GCN Waluigi Stadium' },

	{ id: 25, cup_id: 7, slug: 'rdh', name: 'DS Desert Hills' },
	{ id: 26, cup_id: 7, slug: 'rbc3', name: 'GBA Bowser Castle 3' },
	{ id: 27, cup_id: 7, slug: 'rdkjp', name: 'N64 DK’s Jungle Parkway' },
	{ id: 28, cup_id: 7, slug: 'rmc', name: 'GCN Mario Circuit' },

	{ id: 29, cup_id: 8, slug: 'rmc3', name: 'SNES Mario Circuit 3' },
	{ id: 30, cup_id: 8, slug: 'rpg', name: 'DS Peach Gardens' },
	{ id: 31, cup_id: 8, slug: 'rdkm', name: 'GCN DK Mountain' },
	{ id: 32, cup_id: 8, slug: 'rbc', name: 'N64 Bowser’s Castle' },
];

export async function getCupLeaderboards(
	cupSlug: Cup['slug'],
	categorySlug: Category['slug'],
	modeSlug: Mode
): Promise<TrackLeaderboard[]> {
	const res = await fetch(`/api/${modeSlug}/${categorySlug}/${cupSlug}`);
	if (!res.ok) {
		throw new Error(`Failed to fetch leaderboard: ${res.status}`);
	}
	return await res.json();
}

export function trackFromSlug(trackSlug: string): Track {
	const track = tracks.find((t) => t.slug === trackSlug);
	if (!track) throw new Error(`Track with slug ${trackSlug} not found`);
	return track;
}

export function cupFromTrack(trackSlug: string): Cup {
	const track = trackFromSlug(trackSlug);

	const cup = cups.find((c) => c.id === track.cup_id);
	if (!cup) throw new Error(`Cup with id ${track.cup_id} not found`);
	return cup;
}

export async function getTrackLeaderboard(
	trackSlug: string,
	categorySlug: Category['slug'],
	modeSlug: Mode
): Promise<TrackLeaderboard> {
	const cup = cupFromTrack(trackSlug);
	const trackId = trackFromSlug(trackSlug).id;
	const cupLeaderboard = await getCupLeaderboards(
		cup.slug,
		categorySlug,
		modeSlug
	);
  const trackMap = Object.fromEntries(
    cupLeaderboard.map(item => [item.track.id, item])
  );
	const result = trackMap[trackId]
  console.log(result)
  return result;
}

export async function getUser(id: number): Promise<User> {
  const res = await fetch(`/api/user/${id}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch user: ${res.status}`);
  }
  return await res.json();
}
