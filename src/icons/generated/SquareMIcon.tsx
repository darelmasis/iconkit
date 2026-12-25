import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareMIconLight as SquareMIconLightClassic, SquareMIconRegular as SquareMIconRegularClassic, SquareMIconSolid as SquareMIconSolidClassic, SquareMIconThin as SquareMIconThinClassic } from "../static/classic/s.js";
import { SquareMIconDefault as SquareMIconDefaultDuotone, SquareMIconLight as SquareMIconLightDuotone, SquareMIconRegular as SquareMIconRegularDuotone, SquareMIconThin as SquareMIconThinDuotone } from "../static/duotone/s.js";
import { SquareMIconLight as SquareMIconLightSharp, SquareMIconRegular as SquareMIconRegularSharp, SquareMIconSolid as SquareMIconSolidSharp, SquareMIconThin as SquareMIconThinSharp } from "../static/sharp/s.js";
import { SquareMIconLight as SquareMIconLightSharpDuotone, SquareMIconRegular as SquareMIconRegularSharpDuotone, SquareMIconSolid as SquareMIconSolidSharpDuotone, SquareMIconThin as SquareMIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareMIconLightClassic,
    "regular": SquareMIconRegularClassic,
    "solid": SquareMIconSolidClassic,
    "thin": SquareMIconThinClassic,
  },
  "duotone": {
    "default": SquareMIconDefaultDuotone,
    "light": SquareMIconLightDuotone,
    "regular": SquareMIconRegularDuotone,
    "thin": SquareMIconThinDuotone,
  },
  "sharp": {
    "light": SquareMIconLightSharp,
    "regular": SquareMIconRegularSharp,
    "solid": SquareMIconSolidSharp,
    "thin": SquareMIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareMIconLightSharpDuotone,
    "regular": SquareMIconRegularSharpDuotone,
    "solid": SquareMIconSolidSharpDuotone,
    "thin": SquareMIconThinSharpDuotone,
  },
};

export const SquareMIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
