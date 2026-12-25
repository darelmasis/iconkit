import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MushroomIconLight as MushroomIconLightClassic, MushroomIconRegular as MushroomIconRegularClassic, MushroomIconSolid as MushroomIconSolidClassic, MushroomIconThin as MushroomIconThinClassic } from "../static/classic/m.js";
import { MushroomIconDefault as MushroomIconDefaultDuotone, MushroomIconLight as MushroomIconLightDuotone, MushroomIconRegular as MushroomIconRegularDuotone, MushroomIconThin as MushroomIconThinDuotone } from "../static/duotone/m.js";
import { MushroomIconRegular as MushroomIconRegularPixel } from "../static/pixel/m.js";
import { MushroomIconLight as MushroomIconLightSharp, MushroomIconRegular as MushroomIconRegularSharp, MushroomIconSolid as MushroomIconSolidSharp, MushroomIconThin as MushroomIconThinSharp } from "../static/sharp/m.js";
import { MushroomIconLight as MushroomIconLightSharpDuotone, MushroomIconRegular as MushroomIconRegularSharpDuotone, MushroomIconSolid as MushroomIconSolidSharpDuotone, MushroomIconThin as MushroomIconThinSharpDuotone } from "../static/sharp-duotone/m.js";
import { MushroomIconSolid as MushroomIconSolidVellum } from "../static/vellum/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MushroomIconLightClassic,
    "regular": MushroomIconRegularClassic,
    "solid": MushroomIconSolidClassic,
    "thin": MushroomIconThinClassic,
  },
  "duotone": {
    "default": MushroomIconDefaultDuotone,
    "light": MushroomIconLightDuotone,
    "regular": MushroomIconRegularDuotone,
    "thin": MushroomIconThinDuotone,
  },
  "pixel": {
    "regular": MushroomIconRegularPixel,
  },
  "sharp": {
    "light": MushroomIconLightSharp,
    "regular": MushroomIconRegularSharp,
    "solid": MushroomIconSolidSharp,
    "thin": MushroomIconThinSharp,
  },
  "sharp-duotone": {
    "light": MushroomIconLightSharpDuotone,
    "regular": MushroomIconRegularSharpDuotone,
    "solid": MushroomIconSolidSharpDuotone,
    "thin": MushroomIconThinSharpDuotone,
  },
  "vellum": {
    "solid": MushroomIconSolidVellum,
  },
};

export const MushroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
