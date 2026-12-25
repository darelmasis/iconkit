import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FluxCapacitorIconLight as FluxCapacitorIconLightClassic, FluxCapacitorIconRegular as FluxCapacitorIconRegularClassic, FluxCapacitorIconSolid as FluxCapacitorIconSolidClassic, FluxCapacitorIconThin as FluxCapacitorIconThinClassic } from "../static/classic/f.js";
import { FluxCapacitorIconDefault as FluxCapacitorIconDefaultDuotone, FluxCapacitorIconLight as FluxCapacitorIconLightDuotone, FluxCapacitorIconRegular as FluxCapacitorIconRegularDuotone, FluxCapacitorIconThin as FluxCapacitorIconThinDuotone } from "../static/duotone/f.js";
import { FluxCapacitorIconLight as FluxCapacitorIconLightSharp, FluxCapacitorIconRegular as FluxCapacitorIconRegularSharp, FluxCapacitorIconSolid as FluxCapacitorIconSolidSharp, FluxCapacitorIconThin as FluxCapacitorIconThinSharp } from "../static/sharp/f.js";
import { FluxCapacitorIconLight as FluxCapacitorIconLightSharpDuotone, FluxCapacitorIconRegular as FluxCapacitorIconRegularSharpDuotone, FluxCapacitorIconSolid as FluxCapacitorIconSolidSharpDuotone, FluxCapacitorIconThin as FluxCapacitorIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FluxCapacitorIconLightClassic,
    "regular": FluxCapacitorIconRegularClassic,
    "solid": FluxCapacitorIconSolidClassic,
    "thin": FluxCapacitorIconThinClassic,
  },
  "duotone": {
    "default": FluxCapacitorIconDefaultDuotone,
    "light": FluxCapacitorIconLightDuotone,
    "regular": FluxCapacitorIconRegularDuotone,
    "thin": FluxCapacitorIconThinDuotone,
  },
  "sharp": {
    "light": FluxCapacitorIconLightSharp,
    "regular": FluxCapacitorIconRegularSharp,
    "solid": FluxCapacitorIconSolidSharp,
    "thin": FluxCapacitorIconThinSharp,
  },
  "sharp-duotone": {
    "light": FluxCapacitorIconLightSharpDuotone,
    "regular": FluxCapacitorIconRegularSharpDuotone,
    "solid": FluxCapacitorIconSolidSharpDuotone,
    "thin": FluxCapacitorIconThinSharpDuotone,
  },
};

export const FluxCapacitorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
