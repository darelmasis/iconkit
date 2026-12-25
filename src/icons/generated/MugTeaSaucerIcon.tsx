import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MugTeaSaucerIconLight as MugTeaSaucerIconLightClassic, MugTeaSaucerIconRegular as MugTeaSaucerIconRegularClassic, MugTeaSaucerIconSolid as MugTeaSaucerIconSolidClassic, MugTeaSaucerIconThin as MugTeaSaucerIconThinClassic } from "../static/classic/m.js";
import { MugTeaSaucerIconDefault as MugTeaSaucerIconDefaultDuotone, MugTeaSaucerIconLight as MugTeaSaucerIconLightDuotone, MugTeaSaucerIconRegular as MugTeaSaucerIconRegularDuotone, MugTeaSaucerIconThin as MugTeaSaucerIconThinDuotone } from "../static/duotone/m.js";
import { MugTeaSaucerIconLight as MugTeaSaucerIconLightSharp, MugTeaSaucerIconRegular as MugTeaSaucerIconRegularSharp, MugTeaSaucerIconSolid as MugTeaSaucerIconSolidSharp, MugTeaSaucerIconThin as MugTeaSaucerIconThinSharp } from "../static/sharp/m.js";
import { MugTeaSaucerIconLight as MugTeaSaucerIconLightSharpDuotone, MugTeaSaucerIconRegular as MugTeaSaucerIconRegularSharpDuotone, MugTeaSaucerIconSolid as MugTeaSaucerIconSolidSharpDuotone, MugTeaSaucerIconThin as MugTeaSaucerIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MugTeaSaucerIconLightClassic,
    "regular": MugTeaSaucerIconRegularClassic,
    "solid": MugTeaSaucerIconSolidClassic,
    "thin": MugTeaSaucerIconThinClassic,
  },
  "duotone": {
    "default": MugTeaSaucerIconDefaultDuotone,
    "light": MugTeaSaucerIconLightDuotone,
    "regular": MugTeaSaucerIconRegularDuotone,
    "thin": MugTeaSaucerIconThinDuotone,
  },
  "sharp": {
    "light": MugTeaSaucerIconLightSharp,
    "regular": MugTeaSaucerIconRegularSharp,
    "solid": MugTeaSaucerIconSolidSharp,
    "thin": MugTeaSaucerIconThinSharp,
  },
  "sharp-duotone": {
    "light": MugTeaSaucerIconLightSharpDuotone,
    "regular": MugTeaSaucerIconRegularSharpDuotone,
    "solid": MugTeaSaucerIconSolidSharpDuotone,
    "thin": MugTeaSaucerIconThinSharpDuotone,
  },
};

export const MugTeaSaucerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
