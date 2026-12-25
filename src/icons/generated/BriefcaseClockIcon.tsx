import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BriefcaseClockIconLight as BriefcaseClockIconLightClassic, BriefcaseClockIconRegular as BriefcaseClockIconRegularClassic, BriefcaseClockIconSolid as BriefcaseClockIconSolidClassic, BriefcaseClockIconThin as BriefcaseClockIconThinClassic } from "../static/classic/b.js";
import { BriefcaseClockIconDefault as BriefcaseClockIconDefaultDuotone, BriefcaseClockIconLight as BriefcaseClockIconLightDuotone, BriefcaseClockIconRegular as BriefcaseClockIconRegularDuotone, BriefcaseClockIconThin as BriefcaseClockIconThinDuotone } from "../static/duotone/b.js";
import { BriefcaseClockIconLight as BriefcaseClockIconLightSharp, BriefcaseClockIconRegular as BriefcaseClockIconRegularSharp, BriefcaseClockIconSolid as BriefcaseClockIconSolidSharp, BriefcaseClockIconThin as BriefcaseClockIconThinSharp } from "../static/sharp/b.js";
import { BriefcaseClockIconLight as BriefcaseClockIconLightSharpDuotone, BriefcaseClockIconRegular as BriefcaseClockIconRegularSharpDuotone, BriefcaseClockIconSolid as BriefcaseClockIconSolidSharpDuotone, BriefcaseClockIconThin as BriefcaseClockIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BriefcaseClockIconLightClassic,
    "regular": BriefcaseClockIconRegularClassic,
    "solid": BriefcaseClockIconSolidClassic,
    "thin": BriefcaseClockIconThinClassic,
  },
  "duotone": {
    "default": BriefcaseClockIconDefaultDuotone,
    "light": BriefcaseClockIconLightDuotone,
    "regular": BriefcaseClockIconRegularDuotone,
    "thin": BriefcaseClockIconThinDuotone,
  },
  "sharp": {
    "light": BriefcaseClockIconLightSharp,
    "regular": BriefcaseClockIconRegularSharp,
    "solid": BriefcaseClockIconSolidSharp,
    "thin": BriefcaseClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": BriefcaseClockIconLightSharpDuotone,
    "regular": BriefcaseClockIconRegularSharpDuotone,
    "solid": BriefcaseClockIconSolidSharpDuotone,
    "thin": BriefcaseClockIconThinSharpDuotone,
  },
};

export const BriefcaseClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
