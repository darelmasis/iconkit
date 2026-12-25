import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareCIconLight as SquareCIconLightClassic, SquareCIconRegular as SquareCIconRegularClassic, SquareCIconSolid as SquareCIconSolidClassic, SquareCIconThin as SquareCIconThinClassic } from "../static/classic/s.js";
import { SquareCIconDefault as SquareCIconDefaultDuotone, SquareCIconLight as SquareCIconLightDuotone, SquareCIconRegular as SquareCIconRegularDuotone, SquareCIconThin as SquareCIconThinDuotone } from "../static/duotone/s.js";
import { SquareCIconLight as SquareCIconLightSharp, SquareCIconRegular as SquareCIconRegularSharp, SquareCIconSolid as SquareCIconSolidSharp, SquareCIconThin as SquareCIconThinSharp } from "../static/sharp/s.js";
import { SquareCIconLight as SquareCIconLightSharpDuotone, SquareCIconRegular as SquareCIconRegularSharpDuotone, SquareCIconSolid as SquareCIconSolidSharpDuotone, SquareCIconThin as SquareCIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareCIconLightClassic,
    "regular": SquareCIconRegularClassic,
    "solid": SquareCIconSolidClassic,
    "thin": SquareCIconThinClassic,
  },
  "duotone": {
    "default": SquareCIconDefaultDuotone,
    "light": SquareCIconLightDuotone,
    "regular": SquareCIconRegularDuotone,
    "thin": SquareCIconThinDuotone,
  },
  "sharp": {
    "light": SquareCIconLightSharp,
    "regular": SquareCIconRegularSharp,
    "solid": SquareCIconSolidSharp,
    "thin": SquareCIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareCIconLightSharpDuotone,
    "regular": SquareCIconRegularSharpDuotone,
    "solid": SquareCIconSolidSharpDuotone,
    "thin": SquareCIconThinSharpDuotone,
  },
};

export const SquareCIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
