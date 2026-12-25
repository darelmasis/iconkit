import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePesoIconLight as CirclePesoIconLightClassic, CirclePesoIconRegular as CirclePesoIconRegularClassic, CirclePesoIconSolid as CirclePesoIconSolidClassic, CirclePesoIconThin as CirclePesoIconThinClassic } from "../static/classic/c.js";
import { CirclePesoIconDefault as CirclePesoIconDefaultDuotone, CirclePesoIconLight as CirclePesoIconLightDuotone, CirclePesoIconRegular as CirclePesoIconRegularDuotone, CirclePesoIconThin as CirclePesoIconThinDuotone } from "../static/duotone/c.js";
import { CirclePesoIconLight as CirclePesoIconLightSharp, CirclePesoIconRegular as CirclePesoIconRegularSharp, CirclePesoIconSolid as CirclePesoIconSolidSharp, CirclePesoIconThin as CirclePesoIconThinSharp } from "../static/sharp/c.js";
import { CirclePesoIconLight as CirclePesoIconLightSharpDuotone, CirclePesoIconRegular as CirclePesoIconRegularSharpDuotone, CirclePesoIconSolid as CirclePesoIconSolidSharpDuotone, CirclePesoIconThin as CirclePesoIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePesoIconLightClassic,
    "regular": CirclePesoIconRegularClassic,
    "solid": CirclePesoIconSolidClassic,
    "thin": CirclePesoIconThinClassic,
  },
  "duotone": {
    "default": CirclePesoIconDefaultDuotone,
    "light": CirclePesoIconLightDuotone,
    "regular": CirclePesoIconRegularDuotone,
    "thin": CirclePesoIconThinDuotone,
  },
  "sharp": {
    "light": CirclePesoIconLightSharp,
    "regular": CirclePesoIconRegularSharp,
    "solid": CirclePesoIconSolidSharp,
    "thin": CirclePesoIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePesoIconLightSharpDuotone,
    "regular": CirclePesoIconRegularSharpDuotone,
    "solid": CirclePesoIconSolidSharpDuotone,
    "thin": CirclePesoIconThinSharpDuotone,
  },
};

export const CirclePesoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
