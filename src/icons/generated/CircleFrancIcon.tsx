import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleFrancIconLight as CircleFrancIconLightClassic, CircleFrancIconRegular as CircleFrancIconRegularClassic, CircleFrancIconSolid as CircleFrancIconSolidClassic, CircleFrancIconThin as CircleFrancIconThinClassic } from "../static/classic/c.js";
import { CircleFrancIconDefault as CircleFrancIconDefaultDuotone, CircleFrancIconLight as CircleFrancIconLightDuotone, CircleFrancIconRegular as CircleFrancIconRegularDuotone, CircleFrancIconThin as CircleFrancIconThinDuotone } from "../static/duotone/c.js";
import { CircleFrancIconLight as CircleFrancIconLightSharp, CircleFrancIconRegular as CircleFrancIconRegularSharp, CircleFrancIconSolid as CircleFrancIconSolidSharp, CircleFrancIconThin as CircleFrancIconThinSharp } from "../static/sharp/c.js";
import { CircleFrancIconLight as CircleFrancIconLightSharpDuotone, CircleFrancIconRegular as CircleFrancIconRegularSharpDuotone, CircleFrancIconSolid as CircleFrancIconSolidSharpDuotone, CircleFrancIconThin as CircleFrancIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleFrancIconLightClassic,
    "regular": CircleFrancIconRegularClassic,
    "solid": CircleFrancIconSolidClassic,
    "thin": CircleFrancIconThinClassic,
  },
  "duotone": {
    "default": CircleFrancIconDefaultDuotone,
    "light": CircleFrancIconLightDuotone,
    "regular": CircleFrancIconRegularDuotone,
    "thin": CircleFrancIconThinDuotone,
  },
  "sharp": {
    "light": CircleFrancIconLightSharp,
    "regular": CircleFrancIconRegularSharp,
    "solid": CircleFrancIconSolidSharp,
    "thin": CircleFrancIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleFrancIconLightSharpDuotone,
    "regular": CircleFrancIconRegularSharpDuotone,
    "solid": CircleFrancIconSolidSharpDuotone,
    "thin": CircleFrancIconThinSharpDuotone,
  },
};

export const CircleFrancIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
