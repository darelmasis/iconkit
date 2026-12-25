import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareQuartersIconLight as SquareQuartersIconLightClassic, SquareQuartersIconRegular as SquareQuartersIconRegularClassic, SquareQuartersIconSolid as SquareQuartersIconSolidClassic, SquareQuartersIconThin as SquareQuartersIconThinClassic } from "../static/classic/s.js";
import { SquareQuartersIconDefault as SquareQuartersIconDefaultDuotone, SquareQuartersIconLight as SquareQuartersIconLightDuotone, SquareQuartersIconRegular as SquareQuartersIconRegularDuotone, SquareQuartersIconThin as SquareQuartersIconThinDuotone } from "../static/duotone/s.js";
import { SquareQuartersIconLight as SquareQuartersIconLightSharp, SquareQuartersIconRegular as SquareQuartersIconRegularSharp, SquareQuartersIconSolid as SquareQuartersIconSolidSharp, SquareQuartersIconThin as SquareQuartersIconThinSharp } from "../static/sharp/s.js";
import { SquareQuartersIconLight as SquareQuartersIconLightSharpDuotone, SquareQuartersIconRegular as SquareQuartersIconRegularSharpDuotone, SquareQuartersIconSolid as SquareQuartersIconSolidSharpDuotone, SquareQuartersIconThin as SquareQuartersIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareQuartersIconLightClassic,
    "regular": SquareQuartersIconRegularClassic,
    "solid": SquareQuartersIconSolidClassic,
    "thin": SquareQuartersIconThinClassic,
  },
  "duotone": {
    "default": SquareQuartersIconDefaultDuotone,
    "light": SquareQuartersIconLightDuotone,
    "regular": SquareQuartersIconRegularDuotone,
    "thin": SquareQuartersIconThinDuotone,
  },
  "sharp": {
    "light": SquareQuartersIconLightSharp,
    "regular": SquareQuartersIconRegularSharp,
    "solid": SquareQuartersIconSolidSharp,
    "thin": SquareQuartersIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareQuartersIconLightSharpDuotone,
    "regular": SquareQuartersIconRegularSharpDuotone,
    "solid": SquareQuartersIconSolidSharpDuotone,
    "thin": SquareQuartersIconThinSharpDuotone,
  },
};

export const SquareQuartersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
