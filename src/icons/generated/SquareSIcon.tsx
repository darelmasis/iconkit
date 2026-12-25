import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareSIconLight as SquareSIconLightClassic, SquareSIconRegular as SquareSIconRegularClassic, SquareSIconSolid as SquareSIconSolidClassic, SquareSIconThin as SquareSIconThinClassic } from "../static/classic/s.js";
import { SquareSIconDefault as SquareSIconDefaultDuotone, SquareSIconLight as SquareSIconLightDuotone, SquareSIconRegular as SquareSIconRegularDuotone, SquareSIconThin as SquareSIconThinDuotone } from "../static/duotone/s.js";
import { SquareSIconLight as SquareSIconLightSharp, SquareSIconRegular as SquareSIconRegularSharp, SquareSIconSolid as SquareSIconSolidSharp, SquareSIconThin as SquareSIconThinSharp } from "../static/sharp/s.js";
import { SquareSIconLight as SquareSIconLightSharpDuotone, SquareSIconRegular as SquareSIconRegularSharpDuotone, SquareSIconSolid as SquareSIconSolidSharpDuotone, SquareSIconThin as SquareSIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareSIconLightClassic,
    "regular": SquareSIconRegularClassic,
    "solid": SquareSIconSolidClassic,
    "thin": SquareSIconThinClassic,
  },
  "duotone": {
    "default": SquareSIconDefaultDuotone,
    "light": SquareSIconLightDuotone,
    "regular": SquareSIconRegularDuotone,
    "thin": SquareSIconThinDuotone,
  },
  "sharp": {
    "light": SquareSIconLightSharp,
    "regular": SquareSIconRegularSharp,
    "solid": SquareSIconSolidSharp,
    "thin": SquareSIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareSIconLightSharpDuotone,
    "regular": SquareSIconRegularSharpDuotone,
    "solid": SquareSIconSolidSharpDuotone,
    "thin": SquareSIconThinSharpDuotone,
  },
};

export const SquareSIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
