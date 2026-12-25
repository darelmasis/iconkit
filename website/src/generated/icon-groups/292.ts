import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { InventoryIcon } from "iconkit/icons/InventoryIcon";
import { InvisionIcon } from "iconkit/icons/InvisionIcon";
import { IoxhostIcon } from "iconkit/icons/IoxhostIcon";
import { IslandTreePalmIcon } from "iconkit/icons/IslandTreePalmIcon";
import { ItalicIcon } from "iconkit/icons/ItalicIcon";
import { ItchIoIcon } from "iconkit/icons/ItchIoIcon";
import { ItunesIcon } from "iconkit/icons/ItunesIcon";
import { ItunesNoteIcon } from "iconkit/icons/ItunesNoteIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "InventoryIcon": InventoryIcon,
  "InvisionIcon": InvisionIcon,
  "IoxhostIcon": IoxhostIcon,
  "IslandTreePalmIcon": IslandTreePalmIcon,
  "ItalicIcon": ItalicIcon,
  "ItchIoIcon": ItchIoIcon,
  "ItunesIcon": ItunesIcon,
  "ItunesNoteIcon": ItunesNoteIcon,
};
