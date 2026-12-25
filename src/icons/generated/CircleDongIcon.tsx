import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDongIconLight as CircleDongIconLightClassic, CircleDongIconRegular as CircleDongIconRegularClassic, CircleDongIconSolid as CircleDongIconSolidClassic, CircleDongIconThin as CircleDongIconThinClassic } from "../static/classic/c.js";
import { CircleDongIconDefault as CircleDongIconDefaultDuotone, CircleDongIconLight as CircleDongIconLightDuotone, CircleDongIconRegular as CircleDongIconRegularDuotone, CircleDongIconThin as CircleDongIconThinDuotone } from "../static/duotone/c.js";
import { CircleDongIconLight as CircleDongIconLightSharp, CircleDongIconRegular as CircleDongIconRegularSharp, CircleDongIconSolid as CircleDongIconSolidSharp, CircleDongIconThin as CircleDongIconThinSharp } from "../static/sharp/c.js";
import { CircleDongIconLight as CircleDongIconLightSharpDuotone, CircleDongIconRegular as CircleDongIconRegularSharpDuotone, CircleDongIconSolid as CircleDongIconSolidSharpDuotone, CircleDongIconThin as CircleDongIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDongIconLightClassic,
    "regular": CircleDongIconRegularClassic,
    "solid": CircleDongIconSolidClassic,
    "thin": CircleDongIconThinClassic,
  },
  "duotone": {
    "default": CircleDongIconDefaultDuotone,
    "light": CircleDongIconLightDuotone,
    "regular": CircleDongIconRegularDuotone,
    "thin": CircleDongIconThinDuotone,
  },
  "sharp": {
    "light": CircleDongIconLightSharp,
    "regular": CircleDongIconRegularSharp,
    "solid": CircleDongIconSolidSharp,
    "thin": CircleDongIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDongIconLightSharpDuotone,
    "regular": CircleDongIconRegularSharpDuotone,
    "solid": CircleDongIconSolidSharpDuotone,
    "thin": CircleDongIconThinSharpDuotone,
  },
};

export const CircleDongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
