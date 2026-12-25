import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleFIconLight as CircleFIconLightClassic, CircleFIconRegular as CircleFIconRegularClassic, CircleFIconSolid as CircleFIconSolidClassic, CircleFIconThin as CircleFIconThinClassic } from "../static/classic/c.js";
import { CircleFIconDefault as CircleFIconDefaultDuotone, CircleFIconLight as CircleFIconLightDuotone, CircleFIconRegular as CircleFIconRegularDuotone, CircleFIconThin as CircleFIconThinDuotone } from "../static/duotone/c.js";
import { CircleFIconLight as CircleFIconLightSharp, CircleFIconRegular as CircleFIconRegularSharp, CircleFIconSolid as CircleFIconSolidSharp, CircleFIconThin as CircleFIconThinSharp } from "../static/sharp/c.js";
import { CircleFIconLight as CircleFIconLightSharpDuotone, CircleFIconRegular as CircleFIconRegularSharpDuotone, CircleFIconSolid as CircleFIconSolidSharpDuotone, CircleFIconThin as CircleFIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleFIconLightClassic,
    "regular": CircleFIconRegularClassic,
    "solid": CircleFIconSolidClassic,
    "thin": CircleFIconThinClassic,
  },
  "duotone": {
    "default": CircleFIconDefaultDuotone,
    "light": CircleFIconLightDuotone,
    "regular": CircleFIconRegularDuotone,
    "thin": CircleFIconThinDuotone,
  },
  "sharp": {
    "light": CircleFIconLightSharp,
    "regular": CircleFIconRegularSharp,
    "solid": CircleFIconSolidSharp,
    "thin": CircleFIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleFIconLightSharpDuotone,
    "regular": CircleFIconRegularSharpDuotone,
    "solid": CircleFIconSolidSharpDuotone,
    "thin": CircleFIconThinSharpDuotone,
  },
};

export const CircleFIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
