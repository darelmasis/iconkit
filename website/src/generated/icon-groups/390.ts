import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PretzelIcon } from "iconkit/icons/PretzelIcon";
import { PrintIcon } from "iconkit/icons/PrintIcon";
import { PrintMagnifyingGlassIcon } from "iconkit/icons/PrintMagnifyingGlassIcon";
import { PrintSlashIcon } from "iconkit/icons/PrintSlashIcon";
import { ProIcon } from "iconkit/icons/ProIcon";
import { ProductHuntIcon } from "iconkit/icons/ProductHuntIcon";
import { ProjectorIcon } from "iconkit/icons/ProjectorIcon";
import { PumpIcon } from "iconkit/icons/PumpIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PretzelIcon": PretzelIcon,
  "PrintIcon": PrintIcon,
  "PrintMagnifyingGlassIcon": PrintMagnifyingGlassIcon,
  "PrintSlashIcon": PrintSlashIcon,
  "ProIcon": ProIcon,
  "ProductHuntIcon": ProductHuntIcon,
  "ProjectorIcon": ProjectorIcon,
  "PumpIcon": PumpIcon,
};
