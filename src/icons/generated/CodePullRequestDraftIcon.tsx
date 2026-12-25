import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodePullRequestDraftIconLight as CodePullRequestDraftIconLightClassic, CodePullRequestDraftIconRegular as CodePullRequestDraftIconRegularClassic, CodePullRequestDraftIconSolid as CodePullRequestDraftIconSolidClassic, CodePullRequestDraftIconThin as CodePullRequestDraftIconThinClassic } from "../static/classic/c.js";
import { CodePullRequestDraftIconDefault as CodePullRequestDraftIconDefaultDuotone, CodePullRequestDraftIconLight as CodePullRequestDraftIconLightDuotone, CodePullRequestDraftIconRegular as CodePullRequestDraftIconRegularDuotone, CodePullRequestDraftIconThin as CodePullRequestDraftIconThinDuotone } from "../static/duotone/c.js";
import { CodePullRequestDraftIconLight as CodePullRequestDraftIconLightSharp, CodePullRequestDraftIconRegular as CodePullRequestDraftIconRegularSharp, CodePullRequestDraftIconSolid as CodePullRequestDraftIconSolidSharp, CodePullRequestDraftIconThin as CodePullRequestDraftIconThinSharp } from "../static/sharp/c.js";
import { CodePullRequestDraftIconLight as CodePullRequestDraftIconLightSharpDuotone, CodePullRequestDraftIconRegular as CodePullRequestDraftIconRegularSharpDuotone, CodePullRequestDraftIconSolid as CodePullRequestDraftIconSolidSharpDuotone, CodePullRequestDraftIconThin as CodePullRequestDraftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodePullRequestDraftIconLightClassic,
    "regular": CodePullRequestDraftIconRegularClassic,
    "solid": CodePullRequestDraftIconSolidClassic,
    "thin": CodePullRequestDraftIconThinClassic,
  },
  "duotone": {
    "default": CodePullRequestDraftIconDefaultDuotone,
    "light": CodePullRequestDraftIconLightDuotone,
    "regular": CodePullRequestDraftIconRegularDuotone,
    "thin": CodePullRequestDraftIconThinDuotone,
  },
  "sharp": {
    "light": CodePullRequestDraftIconLightSharp,
    "regular": CodePullRequestDraftIconRegularSharp,
    "solid": CodePullRequestDraftIconSolidSharp,
    "thin": CodePullRequestDraftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodePullRequestDraftIconLightSharpDuotone,
    "regular": CodePullRequestDraftIconRegularSharpDuotone,
    "solid": CodePullRequestDraftIconSolidSharpDuotone,
    "thin": CodePullRequestDraftIconThinSharpDuotone,
  },
};

export const CodePullRequestDraftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
