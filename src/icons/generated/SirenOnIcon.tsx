import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SirenOnIconLight as SirenOnIconLightClassic, SirenOnIconRegular as SirenOnIconRegularClassic, SirenOnIconSolid as SirenOnIconSolidClassic, SirenOnIconThin as SirenOnIconThinClassic } from "../static/classic/s.js";
import { SirenOnIconDefault as SirenOnIconDefaultDuotone, SirenOnIconLight as SirenOnIconLightDuotone, SirenOnIconRegular as SirenOnIconRegularDuotone, SirenOnIconThin as SirenOnIconThinDuotone } from "../static/duotone/s.js";
import { SirenOnIconThin as SirenOnIconThinGraphite } from "../static/graphite/s.js";
import { SirenOnIconLight as SirenOnIconLightSharp, SirenOnIconRegular as SirenOnIconRegularSharp, SirenOnIconSolid as SirenOnIconSolidSharp, SirenOnIconThin as SirenOnIconThinSharp } from "../static/sharp/s.js";
import { SirenOnIconLight as SirenOnIconLightSharpDuotone, SirenOnIconRegular as SirenOnIconRegularSharpDuotone, SirenOnIconSolid as SirenOnIconSolidSharpDuotone, SirenOnIconThin as SirenOnIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SirenOnIconSolid as SirenOnIconSolidVellum } from "../static/vellum/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SirenOnIconLightClassic,
    "regular": SirenOnIconRegularClassic,
    "solid": SirenOnIconSolidClassic,
    "thin": SirenOnIconThinClassic,
  },
  "duotone": {
    "default": SirenOnIconDefaultDuotone,
    "light": SirenOnIconLightDuotone,
    "regular": SirenOnIconRegularDuotone,
    "thin": SirenOnIconThinDuotone,
  },
  "graphite": {
    "thin": SirenOnIconThinGraphite,
  },
  "sharp": {
    "light": SirenOnIconLightSharp,
    "regular": SirenOnIconRegularSharp,
    "solid": SirenOnIconSolidSharp,
    "thin": SirenOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": SirenOnIconLightSharpDuotone,
    "regular": SirenOnIconRegularSharpDuotone,
    "solid": SirenOnIconSolidSharpDuotone,
    "thin": SirenOnIconThinSharpDuotone,
  },
  "vellum": {
    "solid": SirenOnIconSolidVellum,
  },
};

export const SirenOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
