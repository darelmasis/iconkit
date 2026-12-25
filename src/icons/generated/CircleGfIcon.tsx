import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleGfIconLight as CircleGfIconLightClassic, CircleGfIconRegular as CircleGfIconRegularClassic, CircleGfIconSolid as CircleGfIconSolidClassic, CircleGfIconThin as CircleGfIconThinClassic } from "../static/classic/c.js";
import { CircleGfIconDefault as CircleGfIconDefaultDuotone, CircleGfIconLight as CircleGfIconLightDuotone, CircleGfIconRegular as CircleGfIconRegularDuotone, CircleGfIconThin as CircleGfIconThinDuotone } from "../static/duotone/c.js";
import { CircleGfIconLight as CircleGfIconLightSharp, CircleGfIconRegular as CircleGfIconRegularSharp, CircleGfIconSolid as CircleGfIconSolidSharp, CircleGfIconThin as CircleGfIconThinSharp } from "../static/sharp/c.js";
import { CircleGfIconLight as CircleGfIconLightSharpDuotone, CircleGfIconRegular as CircleGfIconRegularSharpDuotone, CircleGfIconSolid as CircleGfIconSolidSharpDuotone, CircleGfIconThin as CircleGfIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleGfIconLightClassic,
    "regular": CircleGfIconRegularClassic,
    "solid": CircleGfIconSolidClassic,
    "thin": CircleGfIconThinClassic,
  },
  "duotone": {
    "default": CircleGfIconDefaultDuotone,
    "light": CircleGfIconLightDuotone,
    "regular": CircleGfIconRegularDuotone,
    "thin": CircleGfIconThinDuotone,
  },
  "sharp": {
    "light": CircleGfIconLightSharp,
    "regular": CircleGfIconRegularSharp,
    "solid": CircleGfIconSolidSharp,
    "thin": CircleGfIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleGfIconLightSharpDuotone,
    "regular": CircleGfIconRegularSharpDuotone,
    "solid": CircleGfIconSolidSharpDuotone,
    "thin": CircleGfIconThinSharpDuotone,
  },
};

export const CircleGfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
