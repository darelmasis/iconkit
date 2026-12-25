import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MasksTheaterIcon } from "iconkit/icons/MasksTheaterIcon";
import { MastodonIcon } from "iconkit/icons/MastodonIcon";
import { MatrixIcon } from "iconkit/icons/MatrixIcon";
import { MattermostIcon } from "iconkit/icons/MattermostIcon";
import { MattressPillowIcon } from "iconkit/icons/MattressPillowIcon";
import { MaxcdnIcon } from "iconkit/icons/MaxcdnIcon";
import { MdbIcon } from "iconkit/icons/MdbIcon";
import { MeatIcon } from "iconkit/icons/MeatIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MasksTheaterIcon": MasksTheaterIcon,
  "MastodonIcon": MastodonIcon,
  "MatrixIcon": MatrixIcon,
  "MattermostIcon": MattermostIcon,
  "MattressPillowIcon": MattressPillowIcon,
  "MaxcdnIcon": MaxcdnIcon,
  "MdbIcon": MdbIcon,
  "MeatIcon": MeatIcon,
};
