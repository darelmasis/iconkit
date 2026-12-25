import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareLariIconLight as SquareLariIconLightClassic, SquareLariIconRegular as SquareLariIconRegularClassic, SquareLariIconSolid as SquareLariIconSolidClassic, SquareLariIconThin as SquareLariIconThinClassic } from "../static/classic/s.js";
import { SquareLariIconDefault as SquareLariIconDefaultDuotone, SquareLariIconLight as SquareLariIconLightDuotone, SquareLariIconRegular as SquareLariIconRegularDuotone, SquareLariIconThin as SquareLariIconThinDuotone } from "../static/duotone/s.js";
import { SquareLariIconLight as SquareLariIconLightSharp, SquareLariIconRegular as SquareLariIconRegularSharp, SquareLariIconSolid as SquareLariIconSolidSharp, SquareLariIconThin as SquareLariIconThinSharp } from "../static/sharp/s.js";
import { SquareLariIconLight as SquareLariIconLightSharpDuotone, SquareLariIconRegular as SquareLariIconRegularSharpDuotone, SquareLariIconSolid as SquareLariIconSolidSharpDuotone, SquareLariIconThin as SquareLariIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareLariIconLightClassic,
    "regular": SquareLariIconRegularClassic,
    "solid": SquareLariIconSolidClassic,
    "thin": SquareLariIconThinClassic,
  },
  "duotone": {
    "default": SquareLariIconDefaultDuotone,
    "light": SquareLariIconLightDuotone,
    "regular": SquareLariIconRegularDuotone,
    "thin": SquareLariIconThinDuotone,
  },
  "sharp": {
    "light": SquareLariIconLightSharp,
    "regular": SquareLariIconRegularSharp,
    "solid": SquareLariIconSolidSharp,
    "thin": SquareLariIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareLariIconLightSharpDuotone,
    "regular": SquareLariIconRegularSharpDuotone,
    "solid": SquareLariIconSolidSharpDuotone,
    "thin": SquareLariIconThinSharpDuotone,
  },
};

export const SquareLariIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
