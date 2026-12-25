import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PenSquareIconLight as PenSquareIconLightClassic, PenSquareIconRegular as PenSquareIconRegularClassic, PenSquareIconSolid as PenSquareIconSolidClassic, PenSquareIconThin as PenSquareIconThinClassic } from "../static/classic/p.js";
import { PenSquareIconDefault as PenSquareIconDefaultDuotone, PenSquareIconLight as PenSquareIconLightDuotone, PenSquareIconRegular as PenSquareIconRegularDuotone, PenSquareIconThin as PenSquareIconThinDuotone } from "../static/duotone/p.js";
import { PenSquareIconLight as PenSquareIconLightSharp, PenSquareIconRegular as PenSquareIconRegularSharp, PenSquareIconSolid as PenSquareIconSolidSharp, PenSquareIconThin as PenSquareIconThinSharp } from "../static/sharp/p.js";
import { PenSquareIconLight as PenSquareIconLightSharpDuotone, PenSquareIconRegular as PenSquareIconRegularSharpDuotone, PenSquareIconSolid as PenSquareIconSolidSharpDuotone, PenSquareIconThin as PenSquareIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PenSquareIconSolid as PenSquareIconSolidVellum } from "../static/vellum/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PenSquareIconLightClassic,
    "regular": PenSquareIconRegularClassic,
    "solid": PenSquareIconSolidClassic,
    "thin": PenSquareIconThinClassic,
  },
  "duotone": {
    "default": PenSquareIconDefaultDuotone,
    "light": PenSquareIconLightDuotone,
    "regular": PenSquareIconRegularDuotone,
    "thin": PenSquareIconThinDuotone,
  },
  "sharp": {
    "light": PenSquareIconLightSharp,
    "regular": PenSquareIconRegularSharp,
    "solid": PenSquareIconSolidSharp,
    "thin": PenSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": PenSquareIconLightSharpDuotone,
    "regular": PenSquareIconRegularSharpDuotone,
    "solid": PenSquareIconSolidSharpDuotone,
    "thin": PenSquareIconThinSharpDuotone,
  },
  "vellum": {
    "solid": PenSquareIconSolidVellum,
  },
};

export const PenSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
