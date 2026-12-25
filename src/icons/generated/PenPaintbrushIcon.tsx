import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenPaintbrushIconLight as PenPaintbrushIconLightClassic, PenPaintbrushIconRegular as PenPaintbrushIconRegularClassic, PenPaintbrushIconSolid as PenPaintbrushIconSolidClassic, PenPaintbrushIconThin as PenPaintbrushIconThinClassic } from "../static/classic/p.js";
import { PenPaintbrushIconDefault as PenPaintbrushIconDefaultDuotone, PenPaintbrushIconLight as PenPaintbrushIconLightDuotone, PenPaintbrushIconRegular as PenPaintbrushIconRegularDuotone, PenPaintbrushIconThin as PenPaintbrushIconThinDuotone } from "../static/duotone/p.js";
import { PenPaintbrushIconLight as PenPaintbrushIconLightSharp, PenPaintbrushIconRegular as PenPaintbrushIconRegularSharp, PenPaintbrushIconSolid as PenPaintbrushIconSolidSharp, PenPaintbrushIconThin as PenPaintbrushIconThinSharp } from "../static/sharp/p.js";
import { PenPaintbrushIconLight as PenPaintbrushIconLightSharpDuotone, PenPaintbrushIconRegular as PenPaintbrushIconRegularSharpDuotone, PenPaintbrushIconSolid as PenPaintbrushIconSolidSharpDuotone, PenPaintbrushIconThin as PenPaintbrushIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenPaintbrushIconLightClassic,
    "regular": PenPaintbrushIconRegularClassic,
    "solid": PenPaintbrushIconSolidClassic,
    "thin": PenPaintbrushIconThinClassic,
  },
  "duotone": {
    "default": PenPaintbrushIconDefaultDuotone,
    "light": PenPaintbrushIconLightDuotone,
    "regular": PenPaintbrushIconRegularDuotone,
    "thin": PenPaintbrushIconThinDuotone,
  },
  "sharp": {
    "light": PenPaintbrushIconLightSharp,
    "regular": PenPaintbrushIconRegularSharp,
    "solid": PenPaintbrushIconSolidSharp,
    "thin": PenPaintbrushIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenPaintbrushIconLightSharpDuotone,
    "regular": PenPaintbrushIconRegularSharpDuotone,
    "solid": PenPaintbrushIconSolidSharpDuotone,
    "thin": PenPaintbrushIconThinSharpDuotone,
  },
};

export const PenPaintbrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
