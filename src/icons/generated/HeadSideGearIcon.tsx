import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideGearIconLight as HeadSideGearIconLightClassic, HeadSideGearIconRegular as HeadSideGearIconRegularClassic, HeadSideGearIconSolid as HeadSideGearIconSolidClassic, HeadSideGearIconThin as HeadSideGearIconThinClassic } from "../static/classic/h.js";
import { HeadSideGearIconDefault as HeadSideGearIconDefaultDuotone, HeadSideGearIconLight as HeadSideGearIconLightDuotone, HeadSideGearIconRegular as HeadSideGearIconRegularDuotone, HeadSideGearIconThin as HeadSideGearIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideGearIconLight as HeadSideGearIconLightSharp, HeadSideGearIconRegular as HeadSideGearIconRegularSharp, HeadSideGearIconSolid as HeadSideGearIconSolidSharp, HeadSideGearIconThin as HeadSideGearIconThinSharp } from "../static/sharp/h.js";
import { HeadSideGearIconLight as HeadSideGearIconLightSharpDuotone, HeadSideGearIconRegular as HeadSideGearIconRegularSharpDuotone, HeadSideGearIconSolid as HeadSideGearIconSolidSharpDuotone, HeadSideGearIconThin as HeadSideGearIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideGearIconLightClassic,
    "regular": HeadSideGearIconRegularClassic,
    "solid": HeadSideGearIconSolidClassic,
    "thin": HeadSideGearIconThinClassic,
  },
  "duotone": {
    "default": HeadSideGearIconDefaultDuotone,
    "light": HeadSideGearIconLightDuotone,
    "regular": HeadSideGearIconRegularDuotone,
    "thin": HeadSideGearIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideGearIconLightSharp,
    "regular": HeadSideGearIconRegularSharp,
    "solid": HeadSideGearIconSolidSharp,
    "thin": HeadSideGearIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideGearIconLightSharpDuotone,
    "regular": HeadSideGearIconRegularSharpDuotone,
    "solid": HeadSideGearIconSolidSharpDuotone,
    "thin": HeadSideGearIconThinSharpDuotone,
  },
};

export const HeadSideGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
