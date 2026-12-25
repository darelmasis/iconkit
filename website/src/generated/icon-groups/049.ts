import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BellSchoolSlashIcon } from "iconkit/icons/BellSchoolSlashIcon";
import { BellSlashIcon } from "iconkit/icons/BellSlashIcon";
import { BellsIcon } from "iconkit/icons/BellsIcon";
import { BenchTreeIcon } from "iconkit/icons/BenchTreeIcon";
import { BetamaxIcon } from "iconkit/icons/BetamaxIcon";
import { BezierCurveIcon } from "iconkit/icons/BezierCurveIcon";
import { BggIcon } from "iconkit/icons/BggIcon";
import { BibleIcon } from "iconkit/icons/BibleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BellSchoolSlashIcon": BellSchoolSlashIcon,
  "BellSlashIcon": BellSlashIcon,
  "BellsIcon": BellsIcon,
  "BenchTreeIcon": BenchTreeIcon,
  "BetamaxIcon": BetamaxIcon,
  "BezierCurveIcon": BezierCurveIcon,
  "BggIcon": BggIcon,
  "BibleIcon": BibleIcon,
};
