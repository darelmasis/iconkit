import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSleepyIconLight as FaceSleepyIconLightClassic, FaceSleepyIconRegular as FaceSleepyIconRegularClassic, FaceSleepyIconSolid as FaceSleepyIconSolidClassic, FaceSleepyIconThin as FaceSleepyIconThinClassic } from "../static/classic/f.js";
import { FaceSleepyIconDefault as FaceSleepyIconDefaultDuotone, FaceSleepyIconLight as FaceSleepyIconLightDuotone, FaceSleepyIconRegular as FaceSleepyIconRegularDuotone, FaceSleepyIconThin as FaceSleepyIconThinDuotone } from "../static/duotone/f.js";
import { FaceSleepyIconLight as FaceSleepyIconLightSharp, FaceSleepyIconRegular as FaceSleepyIconRegularSharp, FaceSleepyIconSolid as FaceSleepyIconSolidSharp, FaceSleepyIconThin as FaceSleepyIconThinSharp } from "../static/sharp/f.js";
import { FaceSleepyIconLight as FaceSleepyIconLightSharpDuotone, FaceSleepyIconRegular as FaceSleepyIconRegularSharpDuotone, FaceSleepyIconSolid as FaceSleepyIconSolidSharpDuotone, FaceSleepyIconThin as FaceSleepyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSleepyIconLightClassic,
    "regular": FaceSleepyIconRegularClassic,
    "solid": FaceSleepyIconSolidClassic,
    "thin": FaceSleepyIconThinClassic,
  },
  "duotone": {
    "default": FaceSleepyIconDefaultDuotone,
    "light": FaceSleepyIconLightDuotone,
    "regular": FaceSleepyIconRegularDuotone,
    "thin": FaceSleepyIconThinDuotone,
  },
  "sharp": {
    "light": FaceSleepyIconLightSharp,
    "regular": FaceSleepyIconRegularSharp,
    "solid": FaceSleepyIconSolidSharp,
    "thin": FaceSleepyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSleepyIconLightSharpDuotone,
    "regular": FaceSleepyIconRegularSharpDuotone,
    "solid": FaceSleepyIconSolidSharpDuotone,
    "thin": FaceSleepyIconThinSharpDuotone,
  },
};

export const FaceSleepyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
