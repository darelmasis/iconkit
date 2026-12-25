import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareLIconLight as SquareLIconLightClassic, SquareLIconRegular as SquareLIconRegularClassic, SquareLIconSolid as SquareLIconSolidClassic, SquareLIconThin as SquareLIconThinClassic } from "../static/classic/s.js";
import { SquareLIconDefault as SquareLIconDefaultDuotone, SquareLIconLight as SquareLIconLightDuotone, SquareLIconRegular as SquareLIconRegularDuotone, SquareLIconThin as SquareLIconThinDuotone } from "../static/duotone/s.js";
import { SquareLIconLight as SquareLIconLightSharp, SquareLIconRegular as SquareLIconRegularSharp, SquareLIconSolid as SquareLIconSolidSharp, SquareLIconThin as SquareLIconThinSharp } from "../static/sharp/s.js";
import { SquareLIconLight as SquareLIconLightSharpDuotone, SquareLIconRegular as SquareLIconRegularSharpDuotone, SquareLIconSolid as SquareLIconSolidSharpDuotone, SquareLIconThin as SquareLIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareLIconLightClassic,
    "regular": SquareLIconRegularClassic,
    "solid": SquareLIconSolidClassic,
    "thin": SquareLIconThinClassic,
  },
  "duotone": {
    "default": SquareLIconDefaultDuotone,
    "light": SquareLIconLightDuotone,
    "regular": SquareLIconRegularDuotone,
    "thin": SquareLIconThinDuotone,
  },
  "sharp": {
    "light": SquareLIconLightSharp,
    "regular": SquareLIconRegularSharp,
    "solid": SquareLIconSolidSharp,
    "thin": SquareLIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareLIconLightSharpDuotone,
    "regular": SquareLIconRegularSharpDuotone,
    "solid": SquareLIconSolidSharpDuotone,
    "thin": SquareLIconThinSharpDuotone,
  },
};

export const SquareLIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
