import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CentosIcon } from "iconkit/icons/CentosIcon";
import { CertificateIcon } from "iconkit/icons/CertificateIcon";
import { ChainBrokenIcon } from "iconkit/icons/ChainBrokenIcon";
import { ChainHorizontalIcon } from "iconkit/icons/ChainHorizontalIcon";
import { ChainHorizontalSlashIcon } from "iconkit/icons/ChainHorizontalSlashIcon";
import { ChainIcon } from "iconkit/icons/ChainIcon";
import { ChairIcon } from "iconkit/icons/ChairIcon";
import { ChairOfficeIcon } from "iconkit/icons/ChairOfficeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CentosIcon": CentosIcon,
  "CertificateIcon": CertificateIcon,
  "ChainBrokenIcon": ChainBrokenIcon,
  "ChainHorizontalIcon": ChainHorizontalIcon,
  "ChainHorizontalSlashIcon": ChainHorizontalSlashIcon,
  "ChainIcon": ChainIcon,
  "ChairIcon": ChairIcon,
  "ChairOfficeIcon": ChairOfficeIcon,
};
