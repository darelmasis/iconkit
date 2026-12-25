import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CakeSliceIconLight as CakeSliceIconLightClassic, CakeSliceIconRegular as CakeSliceIconRegularClassic, CakeSliceIconSolid as CakeSliceIconSolidClassic, CakeSliceIconThin as CakeSliceIconThinClassic } from "../static/classic/c.js";
import { CakeSliceIconDefault as CakeSliceIconDefaultDuotone, CakeSliceIconLight as CakeSliceIconLightDuotone, CakeSliceIconRegular as CakeSliceIconRegularDuotone, CakeSliceIconThin as CakeSliceIconThinDuotone } from "../static/duotone/c.js";
import { CakeSliceIconThin as CakeSliceIconThinGraphite } from "../static/graphite/c.js";
import { CakeSliceIconLight as CakeSliceIconLightSharp, CakeSliceIconRegular as CakeSliceIconRegularSharp, CakeSliceIconSolid as CakeSliceIconSolidSharp, CakeSliceIconThin as CakeSliceIconThinSharp } from "../static/sharp/c.js";
import { CakeSliceIconLight as CakeSliceIconLightSharpDuotone, CakeSliceIconRegular as CakeSliceIconRegularSharpDuotone, CakeSliceIconSolid as CakeSliceIconSolidSharpDuotone, CakeSliceIconThin as CakeSliceIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CakeSliceIconSolid as CakeSliceIconSolidVellum } from "../static/vellum/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CakeSliceIconLightClassic,
    "regular": CakeSliceIconRegularClassic,
    "solid": CakeSliceIconSolidClassic,
    "thin": CakeSliceIconThinClassic,
  },
  "duotone": {
    "default": CakeSliceIconDefaultDuotone,
    "light": CakeSliceIconLightDuotone,
    "regular": CakeSliceIconRegularDuotone,
    "thin": CakeSliceIconThinDuotone,
  },
  "graphite": {
    "thin": CakeSliceIconThinGraphite,
  },
  "sharp": {
    "light": CakeSliceIconLightSharp,
    "regular": CakeSliceIconRegularSharp,
    "solid": CakeSliceIconSolidSharp,
    "thin": CakeSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": CakeSliceIconLightSharpDuotone,
    "regular": CakeSliceIconRegularSharpDuotone,
    "solid": CakeSliceIconSolidSharpDuotone,
    "thin": CakeSliceIconThinSharpDuotone,
  },
  "vellum": {
    "solid": CakeSliceIconSolidVellum,
  },
};

export const CakeSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
