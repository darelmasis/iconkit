import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodePullRequestIconLight as CodePullRequestIconLightClassic, CodePullRequestIconRegular as CodePullRequestIconRegularClassic, CodePullRequestIconSolid as CodePullRequestIconSolidClassic, CodePullRequestIconThin as CodePullRequestIconThinClassic } from "../static/classic/c.js";
import { CodePullRequestIconDefault as CodePullRequestIconDefaultDuotone, CodePullRequestIconLight as CodePullRequestIconLightDuotone, CodePullRequestIconRegular as CodePullRequestIconRegularDuotone, CodePullRequestIconThin as CodePullRequestIconThinDuotone } from "../static/duotone/c.js";
import { CodePullRequestIconLight as CodePullRequestIconLightSharp, CodePullRequestIconRegular as CodePullRequestIconRegularSharp, CodePullRequestIconSolid as CodePullRequestIconSolidSharp, CodePullRequestIconThin as CodePullRequestIconThinSharp } from "../static/sharp/c.js";
import { CodePullRequestIconLight as CodePullRequestIconLightSharpDuotone, CodePullRequestIconRegular as CodePullRequestIconRegularSharpDuotone, CodePullRequestIconSolid as CodePullRequestIconSolidSharpDuotone, CodePullRequestIconThin as CodePullRequestIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodePullRequestIconLightClassic,
    "regular": CodePullRequestIconRegularClassic,
    "solid": CodePullRequestIconSolidClassic,
    "thin": CodePullRequestIconThinClassic,
  },
  "duotone": {
    "default": CodePullRequestIconDefaultDuotone,
    "light": CodePullRequestIconLightDuotone,
    "regular": CodePullRequestIconRegularDuotone,
    "thin": CodePullRequestIconThinDuotone,
  },
  "sharp": {
    "light": CodePullRequestIconLightSharp,
    "regular": CodePullRequestIconRegularSharp,
    "solid": CodePullRequestIconSolidSharp,
    "thin": CodePullRequestIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodePullRequestIconLightSharpDuotone,
    "regular": CodePullRequestIconRegularSharpDuotone,
    "solid": CodePullRequestIconSolidSharpDuotone,
    "thin": CodePullRequestIconThinSharpDuotone,
  },
};

export const CodePullRequestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
