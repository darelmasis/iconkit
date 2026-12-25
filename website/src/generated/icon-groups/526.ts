import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { VirgoIcon } from "iconkit/icons/VirgoIcon";
import { VirusCovidIcon } from "iconkit/icons/VirusCovidIcon";
import { VirusCovidSlashIcon } from "iconkit/icons/VirusCovidSlashIcon";
import { VirusIcon } from "iconkit/icons/VirusIcon";
import { VirusSlashIcon } from "iconkit/icons/VirusSlashIcon";
import { VirusesIcon } from "iconkit/icons/VirusesIcon";
import { VisualStudioIcon } from "iconkit/icons/VisualStudioIcon";
import { VkIcon } from "iconkit/icons/VkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "VirgoIcon": VirgoIcon,
  "VirusCovidIcon": VirusCovidIcon,
  "VirusCovidSlashIcon": VirusCovidSlashIcon,
  "VirusIcon": VirusIcon,
  "VirusSlashIcon": VirusSlashIcon,
  "VirusesIcon": VirusesIcon,
  "VisualStudioIcon": VisualStudioIcon,
  "VkIcon": VkIcon,
};
