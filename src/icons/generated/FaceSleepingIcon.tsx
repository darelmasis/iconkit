import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSleepingIconLight as FaceSleepingIconLightClassic, FaceSleepingIconRegular as FaceSleepingIconRegularClassic, FaceSleepingIconSolid as FaceSleepingIconSolidClassic, FaceSleepingIconThin as FaceSleepingIconThinClassic } from "../static/classic/f.js";
import { FaceSleepingIconDefault as FaceSleepingIconDefaultDuotone, FaceSleepingIconLight as FaceSleepingIconLightDuotone, FaceSleepingIconRegular as FaceSleepingIconRegularDuotone, FaceSleepingIconThin as FaceSleepingIconThinDuotone } from "../static/duotone/f.js";
import { FaceSleepingIconLight as FaceSleepingIconLightSharp, FaceSleepingIconRegular as FaceSleepingIconRegularSharp, FaceSleepingIconSolid as FaceSleepingIconSolidSharp, FaceSleepingIconThin as FaceSleepingIconThinSharp } from "../static/sharp/f.js";
import { FaceSleepingIconLight as FaceSleepingIconLightSharpDuotone, FaceSleepingIconRegular as FaceSleepingIconRegularSharpDuotone, FaceSleepingIconSolid as FaceSleepingIconSolidSharpDuotone, FaceSleepingIconThin as FaceSleepingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSleepingIconLightClassic,
    "regular": FaceSleepingIconRegularClassic,
    "solid": FaceSleepingIconSolidClassic,
    "thin": FaceSleepingIconThinClassic,
  },
  "duotone": {
    "default": FaceSleepingIconDefaultDuotone,
    "light": FaceSleepingIconLightDuotone,
    "regular": FaceSleepingIconRegularDuotone,
    "thin": FaceSleepingIconThinDuotone,
  },
  "sharp": {
    "light": FaceSleepingIconLightSharp,
    "regular": FaceSleepingIconRegularSharp,
    "solid": FaceSleepingIconSolidSharp,
    "thin": FaceSleepingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSleepingIconLightSharpDuotone,
    "regular": FaceSleepingIconRegularSharpDuotone,
    "solid": FaceSleepingIconSolidSharpDuotone,
    "thin": FaceSleepingIconThinSharpDuotone,
  },
};

export const FaceSleepingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
