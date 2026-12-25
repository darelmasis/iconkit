import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareFrancIconLight as SquareFrancIconLightClassic, SquareFrancIconRegular as SquareFrancIconRegularClassic, SquareFrancIconSolid as SquareFrancIconSolidClassic, SquareFrancIconThin as SquareFrancIconThinClassic } from "../static/classic/s.js";
import { SquareFrancIconDefault as SquareFrancIconDefaultDuotone, SquareFrancIconLight as SquareFrancIconLightDuotone, SquareFrancIconRegular as SquareFrancIconRegularDuotone, SquareFrancIconThin as SquareFrancIconThinDuotone } from "../static/duotone/s.js";
import { SquareFrancIconLight as SquareFrancIconLightSharp, SquareFrancIconRegular as SquareFrancIconRegularSharp, SquareFrancIconSolid as SquareFrancIconSolidSharp, SquareFrancIconThin as SquareFrancIconThinSharp } from "../static/sharp/s.js";
import { SquareFrancIconLight as SquareFrancIconLightSharpDuotone, SquareFrancIconRegular as SquareFrancIconRegularSharpDuotone, SquareFrancIconSolid as SquareFrancIconSolidSharpDuotone, SquareFrancIconThin as SquareFrancIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareFrancIconLightClassic,
    "regular": SquareFrancIconRegularClassic,
    "solid": SquareFrancIconSolidClassic,
    "thin": SquareFrancIconThinClassic,
  },
  "duotone": {
    "default": SquareFrancIconDefaultDuotone,
    "light": SquareFrancIconLightDuotone,
    "regular": SquareFrancIconRegularDuotone,
    "thin": SquareFrancIconThinDuotone,
  },
  "sharp": {
    "light": SquareFrancIconLightSharp,
    "regular": SquareFrancIconRegularSharp,
    "solid": SquareFrancIconSolidSharp,
    "thin": SquareFrancIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareFrancIconLightSharpDuotone,
    "regular": SquareFrancIconRegularSharpDuotone,
    "solid": SquareFrancIconSolidSharpDuotone,
    "thin": SquareFrancIconThinSharpDuotone,
  },
};

export const SquareFrancIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
