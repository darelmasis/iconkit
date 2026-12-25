import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareShekelIconLight as SquareShekelIconLightClassic, SquareShekelIconRegular as SquareShekelIconRegularClassic, SquareShekelIconSolid as SquareShekelIconSolidClassic, SquareShekelIconThin as SquareShekelIconThinClassic } from "../static/classic/s.js";
import { SquareShekelIconDefault as SquareShekelIconDefaultDuotone, SquareShekelIconLight as SquareShekelIconLightDuotone, SquareShekelIconRegular as SquareShekelIconRegularDuotone, SquareShekelIconThin as SquareShekelIconThinDuotone } from "../static/duotone/s.js";
import { SquareShekelIconLight as SquareShekelIconLightSharp, SquareShekelIconRegular as SquareShekelIconRegularSharp, SquareShekelIconSolid as SquareShekelIconSolidSharp, SquareShekelIconThin as SquareShekelIconThinSharp } from "../static/sharp/s.js";
import { SquareShekelIconLight as SquareShekelIconLightSharpDuotone, SquareShekelIconRegular as SquareShekelIconRegularSharpDuotone, SquareShekelIconSolid as SquareShekelIconSolidSharpDuotone, SquareShekelIconThin as SquareShekelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareShekelIconLightClassic,
    "regular": SquareShekelIconRegularClassic,
    "solid": SquareShekelIconSolidClassic,
    "thin": SquareShekelIconThinClassic,
  },
  "duotone": {
    "default": SquareShekelIconDefaultDuotone,
    "light": SquareShekelIconLightDuotone,
    "regular": SquareShekelIconRegularDuotone,
    "thin": SquareShekelIconThinDuotone,
  },
  "sharp": {
    "light": SquareShekelIconLightSharp,
    "regular": SquareShekelIconRegularSharp,
    "solid": SquareShekelIconSolidSharp,
    "thin": SquareShekelIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareShekelIconLightSharpDuotone,
    "regular": SquareShekelIconRegularSharpDuotone,
    "solid": SquareShekelIconSolidSharpDuotone,
    "thin": SquareShekelIconThinSharpDuotone,
  },
};

export const SquareShekelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
