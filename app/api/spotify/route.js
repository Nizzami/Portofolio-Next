import getNowPlayingItem from "./spotify";

export const dynamic = "force-dynamic";

export async function GET() {
	let data = false;
	try {
		data = await getNowPlayingItem();
	} catch (error) {
		console.error("Spotify now-playing request failed:", error);
	}

	return Response.json(data || { isPlaying: false }, {
		headers: {
			"Cache-Control": "public, s-maxage=60, stale-while-revalidate=30",
		},
	});
}
