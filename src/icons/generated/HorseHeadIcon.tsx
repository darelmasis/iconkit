import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HorseHeadIconLight as HorseHeadIconLightClassic, HorseHeadIconRegular as HorseHeadIconRegularClassic, HorseHeadIconSolid as HorseHeadIconSolidClassic, HorseHeadIconThin as HorseHeadIconThinClassic } from "../static/classic/h.js";
import { HorseHeadIconDefault as HorseHeadIconDefaultDuotone, HorseHeadIconLight as HorseHeadIconLightDuotone, HorseHeadIconRegular as HorseHeadIconRegularDuotone, HorseHeadIconThin as HorseHeadIconThinDuotone } from "../static/duotone/h.js";
import { HorseHeadIconLight as HorseHeadIconLightSharp, HorseHeadIconRegular as HorseHeadIconRegularSharp, HorseHeadIconSolid as HorseHeadIconSolidSharp, HorseHeadIconThin as HorseHeadIconThinSharp } from "../static/sharp/h.js";
import { HorseHeadIconLight as HorseHeadIconLightSharpDuotone, HorseHeadIconRegular as HorseHeadIconRegularSharpDuotone, HorseHeadIconSolid as HorseHeadIconSolidSharpDuotone, HorseHeadIconThin as HorseHeadIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HorseHeadIconLightClassic,
    "regular": HorseHeadIconRegularClassic,
    "solid": HorseHeadIconSolidClassic,
    "thin": HorseHeadIconThinClassic,
  },
  "duotone": {
    "default": HorseHeadIconDefaultDuotone,
    "light": HorseHeadIconLightDuotone,
    "regular": HorseHeadIconRegularDuotone,
    "thin": HorseHeadIconThinDuotone,
  },
  "sharp": {
    "light": HorseHeadIconLightSharp,
    "regular": HorseHeadIconRegularSharp,
    "solid": HorseHeadIconSolidSharp,
    "thin": HorseHeadIconThinSharp,
  },
  "sharp-duotone": {
    "light": HorseHeadIconLightSharpDuotone,
    "regular": HorseHeadIconRegularSharpDuotone,
    "solid": HorseHeadIconSolidSharpDuotone,
    "thin": HorseHeadIconThinSharpDuotone,
  },
};

export const HorseHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
