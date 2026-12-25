import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodePullRequestClosedIconLight as CodePullRequestClosedIconLightClassic, CodePullRequestClosedIconRegular as CodePullRequestClosedIconRegularClassic, CodePullRequestClosedIconSolid as CodePullRequestClosedIconSolidClassic, CodePullRequestClosedIconThin as CodePullRequestClosedIconThinClassic } from "../static/classic/c.js";
import { CodePullRequestClosedIconDefault as CodePullRequestClosedIconDefaultDuotone, CodePullRequestClosedIconLight as CodePullRequestClosedIconLightDuotone, CodePullRequestClosedIconRegular as CodePullRequestClosedIconRegularDuotone, CodePullRequestClosedIconThin as CodePullRequestClosedIconThinDuotone } from "../static/duotone/c.js";
import { CodePullRequestClosedIconLight as CodePullRequestClosedIconLightSharp, CodePullRequestClosedIconRegular as CodePullRequestClosedIconRegularSharp, CodePullRequestClosedIconSolid as CodePullRequestClosedIconSolidSharp, CodePullRequestClosedIconThin as CodePullRequestClosedIconThinSharp } from "../static/sharp/c.js";
import { CodePullRequestClosedIconLight as CodePullRequestClosedIconLightSharpDuotone, CodePullRequestClosedIconRegular as CodePullRequestClosedIconRegularSharpDuotone, CodePullRequestClosedIconSolid as CodePullRequestClosedIconSolidSharpDuotone, CodePullRequestClosedIconThin as CodePullRequestClosedIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodePullRequestClosedIconLightClassic,
    "regular": CodePullRequestClosedIconRegularClassic,
    "solid": CodePullRequestClosedIconSolidClassic,
    "thin": CodePullRequestClosedIconThinClassic,
  },
  "duotone": {
    "default": CodePullRequestClosedIconDefaultDuotone,
    "light": CodePullRequestClosedIconLightDuotone,
    "regular": CodePullRequestClosedIconRegularDuotone,
    "thin": CodePullRequestClosedIconThinDuotone,
  },
  "sharp": {
    "light": CodePullRequestClosedIconLightSharp,
    "regular": CodePullRequestClosedIconRegularSharp,
    "solid": CodePullRequestClosedIconSolidSharp,
    "thin": CodePullRequestClosedIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodePullRequestClosedIconLightSharpDuotone,
    "regular": CodePullRequestClosedIconRegularSharpDuotone,
    "solid": CodePullRequestClosedIconSolidSharpDuotone,
    "thin": CodePullRequestClosedIconThinSharpDuotone,
  },
};

export const CodePullRequestClosedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
