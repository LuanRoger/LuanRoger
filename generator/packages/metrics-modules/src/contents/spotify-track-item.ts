import { container, text } from "takumi-js/helpers";
import type { SpotifyTrack } from "../services/metrics/interfaces";
import { p, small } from "../styles";
import { image } from "./image";

export async function spotifyTrackItem(item: SpotifyTrack) {
  const { name, image: imageInfo, artists } = item;
  const artistsNames = artists.map((artist) => artist.name).join(", ");

  return container({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
    },
    children: [
      container({
        style: {
          display: "flex",
          alignItems: "center",
          gap: 15,
        },
        children: [
          imageInfo
            ? await image({
                src: imageInfo.url,
                width: imageInfo.width,
                height: imageInfo.height,
                style: {
                  width: "55px",
                  height: "55px",
                  borderRadius: "8px",
                },
              })
            : container({ style: { width: 55, height: 55 } }),
          container({
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 5,
            },
            children: [
              text(name, {
                ...p,
                fontWeight: "bold",
              }),
              text(artistsNames, small),
            ],
          }),
        ],
      }),
    ],
  });
}
