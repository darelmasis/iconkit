import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CloverIcon } from "iconkit/icons/CloverIcon";
import { ClubIcon } from "iconkit/icons/ClubIcon";
import { CmplidIcon } from "iconkit/icons/CmplidIcon";
import { CnyIcon } from "iconkit/icons/CnyIcon";
import { CocktailIcon } from "iconkit/icons/CocktailIcon";
import { CoconutIcon } from "iconkit/icons/CoconutIcon";
import { CodeBranchIcon } from "iconkit/icons/CodeBranchIcon";
import { CodeCommitIcon } from "iconkit/icons/CodeCommitIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CloverIcon": CloverIcon,
  "ClubIcon": ClubIcon,
  "CmplidIcon": CmplidIcon,
  "CnyIcon": CnyIcon,
  "CocktailIcon": CocktailIcon,
  "CoconutIcon": CoconutIcon,
  "CodeBranchIcon": CodeBranchIcon,
  "CodeCommitIcon": CodeCommitIcon,
};
