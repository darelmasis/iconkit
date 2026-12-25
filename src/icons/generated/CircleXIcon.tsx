import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleXIconLight as CircleXIconLightClassic, CircleXIconRegular as CircleXIconRegularClassic, CircleXIconSolid as CircleXIconSolidClassic, CircleXIconThin as CircleXIconThinClassic } from "../static/classic/c.js";
import { CircleXIconDefault as CircleXIconDefaultDuotone, CircleXIconLight as CircleXIconLightDuotone, CircleXIconRegular as CircleXIconRegularDuotone, CircleXIconThin as CircleXIconThinDuotone } from "../static/duotone/c.js";
import { CircleXIconLight as CircleXIconLightSharp, CircleXIconRegular as CircleXIconRegularSharp, CircleXIconSolid as CircleXIconSolidSharp, CircleXIconThin as CircleXIconThinSharp } from "../static/sharp/c.js";
import { CircleXIconLight as CircleXIconLightSharpDuotone, CircleXIconRegular as CircleXIconRegularSharpDuotone, CircleXIconSolid as CircleXIconSolidSharpDuotone, CircleXIconThin as CircleXIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleXIconLightClassic,
    "regular": CircleXIconRegularClassic,
    "solid": CircleXIconSolidClassic,
    "thin": CircleXIconThinClassic,
  },
  "duotone": {
    "default": CircleXIconDefaultDuotone,
    "light": CircleXIconLightDuotone,
    "regular": CircleXIconRegularDuotone,
    "thin": CircleXIconThinDuotone,
  },
  "sharp": {
    "light": CircleXIconLightSharp,
    "regular": CircleXIconRegularSharp,
    "solid": CircleXIconSolidSharp,
    "thin": CircleXIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleXIconLightSharpDuotone,
    "regular": CircleXIconRegularSharpDuotone,
    "solid": CircleXIconSolidSharpDuotone,
    "thin": CircleXIconThinSharpDuotone,
  },
};

export const CircleXIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
