import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleHryvniaIconLight as CircleHryvniaIconLightClassic, CircleHryvniaIconRegular as CircleHryvniaIconRegularClassic, CircleHryvniaIconSolid as CircleHryvniaIconSolidClassic, CircleHryvniaIconThin as CircleHryvniaIconThinClassic } from "../static/classic/c.js";
import { CircleHryvniaIconDefault as CircleHryvniaIconDefaultDuotone, CircleHryvniaIconLight as CircleHryvniaIconLightDuotone, CircleHryvniaIconRegular as CircleHryvniaIconRegularDuotone, CircleHryvniaIconThin as CircleHryvniaIconThinDuotone } from "../static/duotone/c.js";
import { CircleHryvniaIconLight as CircleHryvniaIconLightSharp, CircleHryvniaIconRegular as CircleHryvniaIconRegularSharp, CircleHryvniaIconSolid as CircleHryvniaIconSolidSharp, CircleHryvniaIconThin as CircleHryvniaIconThinSharp } from "../static/sharp/c.js";
import { CircleHryvniaIconLight as CircleHryvniaIconLightSharpDuotone, CircleHryvniaIconRegular as CircleHryvniaIconRegularSharpDuotone, CircleHryvniaIconSolid as CircleHryvniaIconSolidSharpDuotone, CircleHryvniaIconThin as CircleHryvniaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleHryvniaIconLightClassic,
    "regular": CircleHryvniaIconRegularClassic,
    "solid": CircleHryvniaIconSolidClassic,
    "thin": CircleHryvniaIconThinClassic,
  },
  "duotone": {
    "default": CircleHryvniaIconDefaultDuotone,
    "light": CircleHryvniaIconLightDuotone,
    "regular": CircleHryvniaIconRegularDuotone,
    "thin": CircleHryvniaIconThinDuotone,
  },
  "sharp": {
    "light": CircleHryvniaIconLightSharp,
    "regular": CircleHryvniaIconRegularSharp,
    "solid": CircleHryvniaIconSolidSharp,
    "thin": CircleHryvniaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleHryvniaIconLightSharpDuotone,
    "regular": CircleHryvniaIconRegularSharpDuotone,
    "solid": CircleHryvniaIconSolidSharpDuotone,
    "thin": CircleHryvniaIconThinSharpDuotone,
  },
};

export const CircleHryvniaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
