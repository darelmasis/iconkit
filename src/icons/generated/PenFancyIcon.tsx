import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenFancyIconLight as PenFancyIconLightClassic, PenFancyIconRegular as PenFancyIconRegularClassic, PenFancyIconSolid as PenFancyIconSolidClassic, PenFancyIconThin as PenFancyIconThinClassic } from "../static/classic/p.js";
import { PenFancyIconDefault as PenFancyIconDefaultDuotone, PenFancyIconLight as PenFancyIconLightDuotone, PenFancyIconRegular as PenFancyIconRegularDuotone, PenFancyIconThin as PenFancyIconThinDuotone } from "../static/duotone/p.js";
import { PenFancyIconLight as PenFancyIconLightSharp, PenFancyIconRegular as PenFancyIconRegularSharp, PenFancyIconSolid as PenFancyIconSolidSharp, PenFancyIconThin as PenFancyIconThinSharp } from "../static/sharp/p.js";
import { PenFancyIconLight as PenFancyIconLightSharpDuotone, PenFancyIconRegular as PenFancyIconRegularSharpDuotone, PenFancyIconSolid as PenFancyIconSolidSharpDuotone, PenFancyIconThin as PenFancyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenFancyIconLightClassic,
    "regular": PenFancyIconRegularClassic,
    "solid": PenFancyIconSolidClassic,
    "thin": PenFancyIconThinClassic,
  },
  "duotone": {
    "default": PenFancyIconDefaultDuotone,
    "light": PenFancyIconLightDuotone,
    "regular": PenFancyIconRegularDuotone,
    "thin": PenFancyIconThinDuotone,
  },
  "sharp": {
    "light": PenFancyIconLightSharp,
    "regular": PenFancyIconRegularSharp,
    "solid": PenFancyIconSolidSharp,
    "thin": PenFancyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenFancyIconLightSharpDuotone,
    "regular": PenFancyIconRegularSharpDuotone,
    "solid": PenFancyIconSolidSharpDuotone,
    "thin": PenFancyIconThinSharpDuotone,
  },
};

export const PenFancyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
