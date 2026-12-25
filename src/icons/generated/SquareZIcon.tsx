import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareZIconLight as SquareZIconLightClassic, SquareZIconRegular as SquareZIconRegularClassic, SquareZIconSolid as SquareZIconSolidClassic, SquareZIconThin as SquareZIconThinClassic } from "../static/classic/s.js";
import { SquareZIconDefault as SquareZIconDefaultDuotone, SquareZIconLight as SquareZIconLightDuotone, SquareZIconRegular as SquareZIconRegularDuotone, SquareZIconThin as SquareZIconThinDuotone } from "../static/duotone/s.js";
import { SquareZIconLight as SquareZIconLightSharp, SquareZIconRegular as SquareZIconRegularSharp, SquareZIconSolid as SquareZIconSolidSharp, SquareZIconThin as SquareZIconThinSharp } from "../static/sharp/s.js";
import { SquareZIconLight as SquareZIconLightSharpDuotone, SquareZIconRegular as SquareZIconRegularSharpDuotone, SquareZIconSolid as SquareZIconSolidSharpDuotone, SquareZIconThin as SquareZIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareZIconLightClassic,
    "regular": SquareZIconRegularClassic,
    "solid": SquareZIconSolidClassic,
    "thin": SquareZIconThinClassic,
  },
  "duotone": {
    "default": SquareZIconDefaultDuotone,
    "light": SquareZIconLightDuotone,
    "regular": SquareZIconRegularDuotone,
    "thin": SquareZIconThinDuotone,
  },
  "sharp": {
    "light": SquareZIconLightSharp,
    "regular": SquareZIconRegularSharp,
    "solid": SquareZIconSolidSharp,
    "thin": SquareZIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareZIconLightSharpDuotone,
    "regular": SquareZIconRegularSharpDuotone,
    "solid": SquareZIconSolidSharpDuotone,
    "thin": SquareZIconThinSharpDuotone,
  },
};

export const SquareZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
