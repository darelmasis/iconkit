import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefcaseBlankIconLight as BriefcaseBlankIconLightClassic, BriefcaseBlankIconRegular as BriefcaseBlankIconRegularClassic, BriefcaseBlankIconSolid as BriefcaseBlankIconSolidClassic, BriefcaseBlankIconThin as BriefcaseBlankIconThinClassic } from "../static/classic/b.js";
import { BriefcaseBlankIconDefault as BriefcaseBlankIconDefaultDuotone, BriefcaseBlankIconLight as BriefcaseBlankIconLightDuotone, BriefcaseBlankIconRegular as BriefcaseBlankIconRegularDuotone, BriefcaseBlankIconThin as BriefcaseBlankIconThinDuotone } from "../static/duotone/b.js";
import { BriefcaseBlankIconLight as BriefcaseBlankIconLightSharp, BriefcaseBlankIconRegular as BriefcaseBlankIconRegularSharp, BriefcaseBlankIconSolid as BriefcaseBlankIconSolidSharp, BriefcaseBlankIconThin as BriefcaseBlankIconThinSharp } from "../static/sharp/b.js";
import { BriefcaseBlankIconLight as BriefcaseBlankIconLightSharpDuotone, BriefcaseBlankIconRegular as BriefcaseBlankIconRegularSharpDuotone, BriefcaseBlankIconSolid as BriefcaseBlankIconSolidSharpDuotone, BriefcaseBlankIconThin as BriefcaseBlankIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefcaseBlankIconLightClassic,
    "regular": BriefcaseBlankIconRegularClassic,
    "solid": BriefcaseBlankIconSolidClassic,
    "thin": BriefcaseBlankIconThinClassic,
  },
  "duotone": {
    "default": BriefcaseBlankIconDefaultDuotone,
    "light": BriefcaseBlankIconLightDuotone,
    "regular": BriefcaseBlankIconRegularDuotone,
    "thin": BriefcaseBlankIconThinDuotone,
  },
  "sharp": {
    "light": BriefcaseBlankIconLightSharp,
    "regular": BriefcaseBlankIconRegularSharp,
    "solid": BriefcaseBlankIconSolidSharp,
    "thin": BriefcaseBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefcaseBlankIconLightSharpDuotone,
    "regular": BriefcaseBlankIconRegularSharpDuotone,
    "solid": BriefcaseBlankIconSolidSharpDuotone,
    "thin": BriefcaseBlankIconThinSharpDuotone,
  },
};

export const BriefcaseBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
