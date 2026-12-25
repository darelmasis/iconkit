import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareFIconLight as SquareFIconLightClassic, SquareFIconRegular as SquareFIconRegularClassic, SquareFIconSolid as SquareFIconSolidClassic, SquareFIconThin as SquareFIconThinClassic } from "../static/classic/s.js";
import { SquareFIconDefault as SquareFIconDefaultDuotone, SquareFIconLight as SquareFIconLightDuotone, SquareFIconRegular as SquareFIconRegularDuotone, SquareFIconThin as SquareFIconThinDuotone } from "../static/duotone/s.js";
import { SquareFIconLight as SquareFIconLightSharp, SquareFIconRegular as SquareFIconRegularSharp, SquareFIconSolid as SquareFIconSolidSharp, SquareFIconThin as SquareFIconThinSharp } from "../static/sharp/s.js";
import { SquareFIconLight as SquareFIconLightSharpDuotone, SquareFIconRegular as SquareFIconRegularSharpDuotone, SquareFIconSolid as SquareFIconSolidSharpDuotone, SquareFIconThin as SquareFIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareFIconLightClassic,
    "regular": SquareFIconRegularClassic,
    "solid": SquareFIconSolidClassic,
    "thin": SquareFIconThinClassic,
  },
  "duotone": {
    "default": SquareFIconDefaultDuotone,
    "light": SquareFIconLightDuotone,
    "regular": SquareFIconRegularDuotone,
    "thin": SquareFIconThinDuotone,
  },
  "sharp": {
    "light": SquareFIconLightSharp,
    "regular": SquareFIconRegularSharp,
    "solid": SquareFIconSolidSharp,
    "thin": SquareFIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareFIconLightSharpDuotone,
    "regular": SquareFIconRegularSharpDuotone,
    "solid": SquareFIconSolidSharpDuotone,
    "thin": SquareFIconThinSharpDuotone,
  },
};

export const SquareFIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
