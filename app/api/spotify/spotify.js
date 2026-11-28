import "server-only";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
	"https://api.spotify.com/v1/me/player/currently-playing";

// Server-only secrets: never prefix these with NEXT_PUBLIC_.
const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const getAccessToken = async () => {
	const basic = Buffer.from(`${client_id}:${client_secret}`).toString(
		"base64"
	);
	const response = await fetch(TOKEN_ENDPOINT, {
		method: "POST",
		headers: {
			Authorization: `Basic ${basic}`,
			"Content-Type": "application/x-www-form-urlencoded",
		},
		body: new URLSearchParams({
			grant_type: "refresh_token",
			refresh_token,
		}),
		cache: "no-store",
	});

	if (!response.ok) return null;
	const { access_token } = await response.json();
	return access_token ?? null;
};

export default async function getNowPlayingItem() {
	if (!client_id || !client_secret || !refresh_token) return false;

	const access_token = await getAccessToken();
	if (!access_token) return false;

	const response = await fetch(NOW_PLAYING_ENDPOINT, {
		headers: { Authorization: `Bearer ${access_token}` },
		cache: "no-store",
	});
	if (response.status === 204 || !response.ok) return false;

	const song = await response.json();
	if (!song?.item) return false;

	return {
		albumImageUrl: song.item.album?.images?.[0]?.url ?? null,
		artist: song.item.artists.map((_artist) => _artist.name).join(", "),
		isPlaying: song.is_playing,
		songUrl: song.item.external_urls?.spotify ?? null,
		title: song.item.name,
	};
}
