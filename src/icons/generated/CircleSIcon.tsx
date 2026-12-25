import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSIconLight as CircleSIconLightClassic, CircleSIconRegular as CircleSIconRegularClassic, CircleSIconSolid as CircleSIconSolidClassic, CircleSIconThin as CircleSIconThinClassic } from "../static/classic/c.js";
import { CircleSIconDefault as CircleSIconDefaultDuotone, CircleSIconLight as CircleSIconLightDuotone, CircleSIconRegular as CircleSIconRegularDuotone, CircleSIconThin as CircleSIconThinDuotone } from "../static/duotone/c.js";
import { CircleSIconLight as CircleSIconLightSharp, CircleSIconRegular as CircleSIconRegularSharp, CircleSIconSolid as CircleSIconSolidSharp, CircleSIconThin as CircleSIconThinSharp } from "../static/sharp/c.js";
import { CircleSIconLight as CircleSIconLightSharpDuotone, CircleSIconRegular as CircleSIconRegularSharpDuotone, CircleSIconSolid as CircleSIconSolidSharpDuotone, CircleSIconThin as CircleSIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSIconLightClassic,
    "regular": CircleSIconRegularClassic,
    "solid": CircleSIconSolidClassic,
    "thin": CircleSIconThinClassic,
  },
  "duotone": {
    "default": CircleSIconDefaultDuotone,
    "light": CircleSIconLightDuotone,
    "regular": CircleSIconRegularDuotone,
    "thin": CircleSIconThinDuotone,
  },
  "sharp": {
    "light": CircleSIconLightSharp,
    "regular": CircleSIconRegularSharp,
    "solid": CircleSIconSolidSharp,
    "thin": CircleSIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSIconLightSharpDuotone,
    "regular": CircleSIconRegularSharpDuotone,
    "solid": CircleSIconSolidSharpDuotone,
    "thin": CircleSIconThinSharpDuotone,
  },
};

export const CircleSIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
