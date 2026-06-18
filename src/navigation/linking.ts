import type { LinkingOptions } from "@react-navigation/native";
import type { RootStackParamList } from "../types";

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["sidequest://"],
  config: {
    screens: {
      Main: {
        screens: {
          Map: "map",
          Feed: "feed",
          Profile: "profile",
        },
      },
      QuestDetails: "quest/:questId",
    },
  },
};
