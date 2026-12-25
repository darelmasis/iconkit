import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ColonSignIconLight as ColonSignIconLightClassic, ColonSignIconRegular as ColonSignIconRegularClassic, ColonSignIconSolid as ColonSignIconSolidClassic, ColonSignIconThin as ColonSignIconThinClassic } from "../static/classic/c.js";
import { ColonSignIconDefault as ColonSignIconDefaultDuotone, ColonSignIconLight as ColonSignIconLightDuotone, ColonSignIconRegular as ColonSignIconRegularDuotone, ColonSignIconThin as ColonSignIconThinDuotone } from "../static/duotone/c.js";
import { ColonSignIconLight as ColonSignIconLightSharp, ColonSignIconRegular as ColonSignIconRegularSharp, ColonSignIconSolid as ColonSignIconSolidSharp, ColonSignIconThin as ColonSignIconThinSharp } from "../static/sharp/c.js";
import { ColonSignIconLight as ColonSignIconLightSharpDuotone, ColonSignIconRegular as ColonSignIconRegularSharpDuotone, ColonSignIconSolid as ColonSignIconSolidSharpDuotone, ColonSignIconThin as ColonSignIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ColonSignIconLightClassic,
    "regular": ColonSignIconRegularClassic,
    "solid": ColonSignIconSolidClassic,
    "thin": ColonSignIconThinClassic,
  },
  "duotone": {
    "default": ColonSignIconDefaultDuotone,
    "light": ColonSignIconLightDuotone,
    "regular": ColonSignIconRegularDuotone,
    "thin": ColonSignIconThinDuotone,
  },
  "sharp": {
    "light": ColonSignIconLightSharp,
    "regular": ColonSignIconRegularSharp,
    "solid": ColonSignIconSolidSharp,
    "thin": ColonSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": ColonSignIconLightSharpDuotone,
    "regular": ColonSignIconRegularSharpDuotone,
    "solid": ColonSignIconSolidSharpDuotone,
    "thin": ColonSignIconThinSharpDuotone,
  },
};

export const ColonSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
