import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HardHatIconLight as HardHatIconLightClassic, HardHatIconRegular as HardHatIconRegularClassic, HardHatIconSolid as HardHatIconSolidClassic, HardHatIconThin as HardHatIconThinClassic } from "../static/classic/h.js";
import { HardHatIconDefault as HardHatIconDefaultDuotone, HardHatIconLight as HardHatIconLightDuotone, HardHatIconRegular as HardHatIconRegularDuotone, HardHatIconThin as HardHatIconThinDuotone } from "../static/duotone/h.js";
import { HardHatIconLight as HardHatIconLightSharp, HardHatIconRegular as HardHatIconRegularSharp, HardHatIconSolid as HardHatIconSolidSharp, HardHatIconThin as HardHatIconThinSharp } from "../static/sharp/h.js";
import { HardHatIconLight as HardHatIconLightSharpDuotone, HardHatIconRegular as HardHatIconRegularSharpDuotone, HardHatIconSolid as HardHatIconSolidSharpDuotone, HardHatIconThin as HardHatIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HardHatIconLightClassic,
    "regular": HardHatIconRegularClassic,
    "solid": HardHatIconSolidClassic,
    "thin": HardHatIconThinClassic,
  },
  "duotone": {
    "default": HardHatIconDefaultDuotone,
    "light": HardHatIconLightDuotone,
    "regular": HardHatIconRegularDuotone,
    "thin": HardHatIconThinDuotone,
  },
  "sharp": {
    "light": HardHatIconLightSharp,
    "regular": HardHatIconRegularSharp,
    "solid": HardHatIconSolidSharp,
    "thin": HardHatIconThinSharp,
  },
  "sharp-duotone": {
    "light": HardHatIconLightSharpDuotone,
    "regular": HardHatIconRegularSharpDuotone,
    "solid": HardHatIconSolidSharpDuotone,
    "thin": HardHatIconThinSharpDuotone,
  },
};

export const HardHatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
