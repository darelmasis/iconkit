import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareLitecoinIconLight as SquareLitecoinIconLightClassic, SquareLitecoinIconRegular as SquareLitecoinIconRegularClassic, SquareLitecoinIconSolid as SquareLitecoinIconSolidClassic, SquareLitecoinIconThin as SquareLitecoinIconThinClassic } from "../static/classic/s.js";
import { SquareLitecoinIconDefault as SquareLitecoinIconDefaultDuotone, SquareLitecoinIconLight as SquareLitecoinIconLightDuotone, SquareLitecoinIconRegular as SquareLitecoinIconRegularDuotone, SquareLitecoinIconThin as SquareLitecoinIconThinDuotone } from "../static/duotone/s.js";
import { SquareLitecoinIconLight as SquareLitecoinIconLightSharp, SquareLitecoinIconRegular as SquareLitecoinIconRegularSharp, SquareLitecoinIconSolid as SquareLitecoinIconSolidSharp, SquareLitecoinIconThin as SquareLitecoinIconThinSharp } from "../static/sharp/s.js";
import { SquareLitecoinIconLight as SquareLitecoinIconLightSharpDuotone, SquareLitecoinIconRegular as SquareLitecoinIconRegularSharpDuotone, SquareLitecoinIconSolid as SquareLitecoinIconSolidSharpDuotone, SquareLitecoinIconThin as SquareLitecoinIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareLitecoinIconLightClassic,
    "regular": SquareLitecoinIconRegularClassic,
    "solid": SquareLitecoinIconSolidClassic,
    "thin": SquareLitecoinIconThinClassic,
  },
  "duotone": {
    "default": SquareLitecoinIconDefaultDuotone,
    "light": SquareLitecoinIconLightDuotone,
    "regular": SquareLitecoinIconRegularDuotone,
    "thin": SquareLitecoinIconThinDuotone,
  },
  "sharp": {
    "light": SquareLitecoinIconLightSharp,
    "regular": SquareLitecoinIconRegularSharp,
    "solid": SquareLitecoinIconSolidSharp,
    "thin": SquareLitecoinIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareLitecoinIconLightSharpDuotone,
    "regular": SquareLitecoinIconRegularSharpDuotone,
    "solid": SquareLitecoinIconSolidSharpDuotone,
    "thin": SquareLitecoinIconThinSharpDuotone,
  },
};

export const SquareLitecoinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
