import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePIconLight as SquarePIconLightClassic, SquarePIconRegular as SquarePIconRegularClassic, SquarePIconSolid as SquarePIconSolidClassic, SquarePIconThin as SquarePIconThinClassic } from "../static/classic/s.js";
import { SquarePIconDefault as SquarePIconDefaultDuotone, SquarePIconLight as SquarePIconLightDuotone, SquarePIconRegular as SquarePIconRegularDuotone, SquarePIconThin as SquarePIconThinDuotone } from "../static/duotone/s.js";
import { SquarePIconLight as SquarePIconLightSharp, SquarePIconRegular as SquarePIconRegularSharp, SquarePIconSolid as SquarePIconSolidSharp, SquarePIconThin as SquarePIconThinSharp } from "../static/sharp/s.js";
import { SquarePIconLight as SquarePIconLightSharpDuotone, SquarePIconRegular as SquarePIconRegularSharpDuotone, SquarePIconSolid as SquarePIconSolidSharpDuotone, SquarePIconThin as SquarePIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePIconLightClassic,
    "regular": SquarePIconRegularClassic,
    "solid": SquarePIconSolidClassic,
    "thin": SquarePIconThinClassic,
  },
  "duotone": {
    "default": SquarePIconDefaultDuotone,
    "light": SquarePIconLightDuotone,
    "regular": SquarePIconRegularDuotone,
    "thin": SquarePIconThinDuotone,
  },
  "sharp": {
    "light": SquarePIconLightSharp,
    "regular": SquarePIconRegularSharp,
    "solid": SquarePIconSolidSharp,
    "thin": SquarePIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePIconLightSharpDuotone,
    "regular": SquarePIconRegularSharpDuotone,
    "solid": SquarePIconSolidSharpDuotone,
    "thin": SquarePIconThinSharpDuotone,
  },
};

export const SquarePIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
