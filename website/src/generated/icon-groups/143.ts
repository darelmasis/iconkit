import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CodeCompareIcon } from "iconkit/icons/CodeCompareIcon";
import { CodeForkIcon } from "iconkit/icons/CodeForkIcon";
import { CodeIcon } from "iconkit/icons/CodeIcon";
import { CodeMergeIcon } from "iconkit/icons/CodeMergeIcon";
import { CodePullRequestClosedIcon } from "iconkit/icons/CodePullRequestClosedIcon";
import { CodePullRequestDraftIcon } from "iconkit/icons/CodePullRequestDraftIcon";
import { CodePullRequestIcon } from "iconkit/icons/CodePullRequestIcon";
import { CodeSimpleIcon } from "iconkit/icons/CodeSimpleIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CodeCompareIcon": CodeCompareIcon,
  "CodeForkIcon": CodeForkIcon,
  "CodeIcon": CodeIcon,
  "CodeMergeIcon": CodeMergeIcon,
  "CodePullRequestClosedIcon": CodePullRequestClosedIcon,
  "CodePullRequestDraftIcon": CodePullRequestDraftIcon,
  "CodePullRequestIcon": CodePullRequestIcon,
  "CodeSimpleIcon": CodeSimpleIcon,
};
