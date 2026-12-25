import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GithubIcon } from "iconkit/icons/GithubIcon";
import { GithubSquareIcon } from "iconkit/icons/GithubSquareIcon";
import { GitkrakenIcon } from "iconkit/icons/GitkrakenIcon";
import { GitlabIcon } from "iconkit/icons/GitlabIcon";
import { GitlabSquareIcon } from "iconkit/icons/GitlabSquareIcon";
import { GitterIcon } from "iconkit/icons/GitterIcon";
import { GlassCitrusIcon } from "iconkit/icons/GlassCitrusIcon";
import { GlassEmptyIcon } from "iconkit/icons/GlassEmptyIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GithubIcon": GithubIcon,
  "GithubSquareIcon": GithubSquareIcon,
  "GitkrakenIcon": GitkrakenIcon,
  "GitlabIcon": GitlabIcon,
  "GitlabSquareIcon": GitlabSquareIcon,
  "GitterIcon": GitterIcon,
  "GlassCitrusIcon": GlassCitrusIcon,
  "GlassEmptyIcon": GlassEmptyIcon,
};
