import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareTengeIconLight as SquareTengeIconLightClassic, SquareTengeIconRegular as SquareTengeIconRegularClassic, SquareTengeIconSolid as SquareTengeIconSolidClassic, SquareTengeIconThin as SquareTengeIconThinClassic } from "../static/classic/s.js";
import { SquareTengeIconDefault as SquareTengeIconDefaultDuotone, SquareTengeIconLight as SquareTengeIconLightDuotone, SquareTengeIconRegular as SquareTengeIconRegularDuotone, SquareTengeIconThin as SquareTengeIconThinDuotone } from "../static/duotone/s.js";
import { SquareTengeIconLight as SquareTengeIconLightSharp, SquareTengeIconRegular as SquareTengeIconRegularSharp, SquareTengeIconSolid as SquareTengeIconSolidSharp, SquareTengeIconThin as SquareTengeIconThinSharp } from "../static/sharp/s.js";
import { SquareTengeIconLight as SquareTengeIconLightSharpDuotone, SquareTengeIconRegular as SquareTengeIconRegularSharpDuotone, SquareTengeIconSolid as SquareTengeIconSolidSharpDuotone, SquareTengeIconThin as SquareTengeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareTengeIconLightClassic,
    "regular": SquareTengeIconRegularClassic,
    "solid": SquareTengeIconSolidClassic,
    "thin": SquareTengeIconThinClassic,
  },
  "duotone": {
    "default": SquareTengeIconDefaultDuotone,
    "light": SquareTengeIconLightDuotone,
    "regular": SquareTengeIconRegularDuotone,
    "thin": SquareTengeIconThinDuotone,
  },
  "sharp": {
    "light": SquareTengeIconLightSharp,
    "regular": SquareTengeIconRegularSharp,
    "solid": SquareTengeIconSolidSharp,
    "thin": SquareTengeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareTengeIconLightSharpDuotone,
    "regular": SquareTengeIconRegularSharpDuotone,
    "solid": SquareTengeIconSolidSharpDuotone,
    "thin": SquareTengeIconThinSharpDuotone,
  },
};

export const SquareTengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
