import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { KrwIcon } from "iconkit/icons/KrwIcon";
import { KubernetesIcon } from "iconkit/icons/KubernetesIcon";
import { LIcon } from "iconkit/icons/LIcon";
import { LabelIcon } from "iconkit/icons/LabelIcon";
import { LacrosseStickBallIcon } from "iconkit/icons/LacrosseStickBallIcon";
import { LacrosseStickIcon } from "iconkit/icons/LacrosseStickIcon";
import { LadderWaterIcon } from "iconkit/icons/LadderWaterIcon";
import { LambdaIcon } from "iconkit/icons/LambdaIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "KrwIcon": KrwIcon,
  "KubernetesIcon": KubernetesIcon,
  "LIcon": LIcon,
  "LabelIcon": LabelIcon,
  "LacrosseStickBallIcon": LacrosseStickBallIcon,
  "LacrosseStickIcon": LacrosseStickIcon,
  "LadderWaterIcon": LadderWaterIcon,
  "LambdaIcon": LambdaIcon,
};
