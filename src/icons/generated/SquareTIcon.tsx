import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareTIconLight as SquareTIconLightClassic, SquareTIconRegular as SquareTIconRegularClassic, SquareTIconSolid as SquareTIconSolidClassic, SquareTIconThin as SquareTIconThinClassic } from "../static/classic/s.js";
import { SquareTIconDefault as SquareTIconDefaultDuotone, SquareTIconLight as SquareTIconLightDuotone, SquareTIconRegular as SquareTIconRegularDuotone, SquareTIconThin as SquareTIconThinDuotone } from "../static/duotone/s.js";
import { SquareTIconLight as SquareTIconLightSharp, SquareTIconRegular as SquareTIconRegularSharp, SquareTIconSolid as SquareTIconSolidSharp, SquareTIconThin as SquareTIconThinSharp } from "../static/sharp/s.js";
import { SquareTIconLight as SquareTIconLightSharpDuotone, SquareTIconRegular as SquareTIconRegularSharpDuotone, SquareTIconSolid as SquareTIconSolidSharpDuotone, SquareTIconThin as SquareTIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareTIconLightClassic,
    "regular": SquareTIconRegularClassic,
    "solid": SquareTIconSolidClassic,
    "thin": SquareTIconThinClassic,
  },
  "duotone": {
    "default": SquareTIconDefaultDuotone,
    "light": SquareTIconLightDuotone,
    "regular": SquareTIconRegularDuotone,
    "thin": SquareTIconThinDuotone,
  },
  "sharp": {
    "light": SquareTIconLightSharp,
    "regular": SquareTIconRegularSharp,
    "solid": SquareTIconSolidSharp,
    "thin": SquareTIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareTIconLightSharpDuotone,
    "regular": SquareTIconRegularSharpDuotone,
    "solid": SquareTIconSolidSharpDuotone,
    "thin": SquareTIconThinSharpDuotone,
  },
};

export const SquareTIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
