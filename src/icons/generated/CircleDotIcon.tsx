import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDotIconLight as CircleDotIconLightClassic, CircleDotIconRegular as CircleDotIconRegularClassic, CircleDotIconSolid as CircleDotIconSolidClassic, CircleDotIconThin as CircleDotIconThinClassic } from "../static/classic/c.js";
import { CircleDotIconDefault as CircleDotIconDefaultDuotone, CircleDotIconLight as CircleDotIconLightDuotone, CircleDotIconRegular as CircleDotIconRegularDuotone, CircleDotIconThin as CircleDotIconThinDuotone } from "../static/duotone/c.js";
import { CircleDotIconLight as CircleDotIconLightSharp, CircleDotIconRegular as CircleDotIconRegularSharp, CircleDotIconSolid as CircleDotIconSolidSharp, CircleDotIconThin as CircleDotIconThinSharp } from "../static/sharp/c.js";
import { CircleDotIconLight as CircleDotIconLightSharpDuotone, CircleDotIconRegular as CircleDotIconRegularSharpDuotone, CircleDotIconSolid as CircleDotIconSolidSharpDuotone, CircleDotIconThin as CircleDotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDotIconLightClassic,
    "regular": CircleDotIconRegularClassic,
    "solid": CircleDotIconSolidClassic,
    "thin": CircleDotIconThinClassic,
  },
  "duotone": {
    "default": CircleDotIconDefaultDuotone,
    "light": CircleDotIconLightDuotone,
    "regular": CircleDotIconRegularDuotone,
    "thin": CircleDotIconThinDuotone,
  },
  "sharp": {
    "light": CircleDotIconLightSharp,
    "regular": CircleDotIconRegularSharp,
    "solid": CircleDotIconSolidSharp,
    "thin": CircleDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDotIconLightSharpDuotone,
    "regular": CircleDotIconRegularSharpDuotone,
    "solid": CircleDotIconSolidSharpDuotone,
    "thin": CircleDotIconThinSharpDuotone,
  },
};

export const CircleDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
