import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareCediIconLight as SquareCediIconLightClassic, SquareCediIconRegular as SquareCediIconRegularClassic, SquareCediIconSolid as SquareCediIconSolidClassic, SquareCediIconThin as SquareCediIconThinClassic } from "../static/classic/s.js";
import { SquareCediIconDefault as SquareCediIconDefaultDuotone, SquareCediIconLight as SquareCediIconLightDuotone, SquareCediIconRegular as SquareCediIconRegularDuotone, SquareCediIconThin as SquareCediIconThinDuotone } from "../static/duotone/s.js";
import { SquareCediIconLight as SquareCediIconLightSharp, SquareCediIconRegular as SquareCediIconRegularSharp, SquareCediIconSolid as SquareCediIconSolidSharp, SquareCediIconThin as SquareCediIconThinSharp } from "../static/sharp/s.js";
import { SquareCediIconLight as SquareCediIconLightSharpDuotone, SquareCediIconRegular as SquareCediIconRegularSharpDuotone, SquareCediIconSolid as SquareCediIconSolidSharpDuotone, SquareCediIconThin as SquareCediIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareCediIconLightClassic,
    "regular": SquareCediIconRegularClassic,
    "solid": SquareCediIconSolidClassic,
    "thin": SquareCediIconThinClassic,
  },
  "duotone": {
    "default": SquareCediIconDefaultDuotone,
    "light": SquareCediIconLightDuotone,
    "regular": SquareCediIconRegularDuotone,
    "thin": SquareCediIconThinDuotone,
  },
  "sharp": {
    "light": SquareCediIconLightSharp,
    "regular": SquareCediIconRegularSharp,
    "solid": SquareCediIconSolidSharp,
    "thin": SquareCediIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareCediIconLightSharpDuotone,
    "regular": SquareCediIconRegularSharpDuotone,
    "solid": SquareCediIconSolidSharpDuotone,
    "thin": SquareCediIconThinSharpDuotone,
  },
};

export const SquareCediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
