import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareLiraIconLight as SquareLiraIconLightClassic, SquareLiraIconRegular as SquareLiraIconRegularClassic, SquareLiraIconSolid as SquareLiraIconSolidClassic, SquareLiraIconThin as SquareLiraIconThinClassic } from "../static/classic/s.js";
import { SquareLiraIconDefault as SquareLiraIconDefaultDuotone, SquareLiraIconLight as SquareLiraIconLightDuotone, SquareLiraIconRegular as SquareLiraIconRegularDuotone, SquareLiraIconThin as SquareLiraIconThinDuotone } from "../static/duotone/s.js";
import { SquareLiraIconLight as SquareLiraIconLightSharp, SquareLiraIconRegular as SquareLiraIconRegularSharp, SquareLiraIconSolid as SquareLiraIconSolidSharp, SquareLiraIconThin as SquareLiraIconThinSharp } from "../static/sharp/s.js";
import { SquareLiraIconLight as SquareLiraIconLightSharpDuotone, SquareLiraIconRegular as SquareLiraIconRegularSharpDuotone, SquareLiraIconSolid as SquareLiraIconSolidSharpDuotone, SquareLiraIconThin as SquareLiraIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareLiraIconLightClassic,
    "regular": SquareLiraIconRegularClassic,
    "solid": SquareLiraIconSolidClassic,
    "thin": SquareLiraIconThinClassic,
  },
  "duotone": {
    "default": SquareLiraIconDefaultDuotone,
    "light": SquareLiraIconLightDuotone,
    "regular": SquareLiraIconRegularDuotone,
    "thin": SquareLiraIconThinDuotone,
  },
  "sharp": {
    "light": SquareLiraIconLightSharp,
    "regular": SquareLiraIconRegularSharp,
    "solid": SquareLiraIconSolidSharp,
    "thin": SquareLiraIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareLiraIconLightSharpDuotone,
    "regular": SquareLiraIconRegularSharpDuotone,
    "solid": SquareLiraIconSolidSharpDuotone,
    "thin": SquareLiraIconThinSharpDuotone,
  },
};

export const SquareLiraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
