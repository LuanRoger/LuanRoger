import { container, text } from "takumi-js/helpers";
import ErrorText from "../contents/error";
import { Module } from "./base";
import { h3, h4, p } from "../styles";
import { metricsApi } from "../services/metrics";
import iconLabel from "../contents/icon-label";
import { steamIcon } from "../icons/steam";
import { image } from "../contents/image";
import { trophyIcon } from "../icons/trophy";

import { steamAchievementsList } from "../contents/steam-achievements";
import { historyIcon } from "../icons";

export class SteamModule extends Module {
  constructor(debug: boolean = false) {
    super(
      {
        name: "Steam",
        description: "Show the achievemnts of the last played game.",
        width: 800,
        height: 460,
      },
      debug,
    );
  }

  override async content() {
    const [lastPlayedGame] = await metricsApi.steamGames();

    if (!lastPlayedGame) {
      return [ErrorText()];
    }

    const { appId, name, imgIconUrl, playtimeForever } = lastPlayedGame;
    const gameIcon = `https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/${appId}/${imgIconUrl}.jpg`;

    const [achievements, gameSchema] = await Promise.all([
      metricsApi.steamGameAchievements(appId),
      metricsApi.steamGameSchema(appId),
    ]);

    const playtimeInHours = Math.ceil(playtimeForever / 60);
    const totalAchievements = achievements.length;
    const unlockedAchievements = achievements
      .filter((achievement) => achievement.achieved)
      .sort((first, second) => second.unlocktime - first.unlocktime);
    const totalUnlockedAchievements = unlockedAchievements.length;

    const schemaIcons = new Map(
      gameSchema.availableGameStats.achievements.map(({ name, icon }) => [
        name,
        icon,
      ]),
    );
    const achievementsWithIcons = unlockedAchievements
      .slice(0, 4)
      .map((achievement) => ({
        achievement,
        icon: schemaIcons.get(achievement.apiname) || achievement.icon,
      }));

    return [
      container({
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 20,
        },
        children: [
          iconLabel({
            icon: await steamIcon(),
            label: text("Steam", h3),
          }),
          iconLabel({
            icon: imgIconUrl
              ? await image({
                  src: gameIcon,
                  style: {
                    width: "54px",
                    height: "54px",
                    borderRadius: "8px",
                  },
                })
              : container({ style: { width: 54, height: 54 } }),
            label: container({
              style: {
                display: "flex",
                flexDirection: "column",
                gap: 4,
              },
              children: [
                text(name, h4),
                iconLabel({
                  icon: await trophyIcon(),
                  label: text(
                    `${totalUnlockedAchievements}/${totalAchievements} achievements unlocked`,
                    p,
                  ),
                }),
                iconLabel({
                  icon: await historyIcon(),
                  label: text(`${playtimeInHours} hours played`, p),
                }),
              ],
            }),
            style: {
              display: "flex",
              flexDirection: "row",
              gap: 8,
            },
          }),
          await steamAchievementsList(achievementsWithIcons),
        ],
      }),
    ];
  }
}
