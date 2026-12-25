import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenAltIconLight as PenAltIconLightClassic, PenAltIconRegular as PenAltIconRegularClassic, PenAltIconSolid as PenAltIconSolidClassic, PenAltIconThin as PenAltIconThinClassic } from "../static/classic/p.js";
import { PenAltIconDefault as PenAltIconDefaultDuotone, PenAltIconLight as PenAltIconLightDuotone, PenAltIconRegular as PenAltIconRegularDuotone, PenAltIconThin as PenAltIconThinDuotone } from "../static/duotone/p.js";
import { PenAltIconLight as PenAltIconLightSharp, PenAltIconRegular as PenAltIconRegularSharp, PenAltIconSolid as PenAltIconSolidSharp, PenAltIconThin as PenAltIconThinSharp } from "../static/sharp/p.js";
import { PenAltIconLight as PenAltIconLightSharpDuotone, PenAltIconRegular as PenAltIconRegularSharpDuotone, PenAltIconSolid as PenAltIconSolidSharpDuotone, PenAltIconThin as PenAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenAltIconLightClassic,
    "regular": PenAltIconRegularClassic,
    "solid": PenAltIconSolidClassic,
    "thin": PenAltIconThinClassic,
  },
  "duotone": {
    "default": PenAltIconDefaultDuotone,
    "light": PenAltIconLightDuotone,
    "regular": PenAltIconRegularDuotone,
    "thin": PenAltIconThinDuotone,
  },
  "sharp": {
    "light": PenAltIconLightSharp,
    "regular": PenAltIconRegularSharp,
    "solid": PenAltIconSolidSharp,
    "thin": PenAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenAltIconLightSharpDuotone,
    "regular": PenAltIconRegularSharpDuotone,
    "solid": PenAltIconSolidSharpDuotone,
    "thin": PenAltIconThinSharpDuotone,
  },
};

export const PenAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
