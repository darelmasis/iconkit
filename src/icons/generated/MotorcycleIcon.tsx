import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MotorcycleIconLight as MotorcycleIconLightClassic, MotorcycleIconRegular as MotorcycleIconRegularClassic, MotorcycleIconSolid as MotorcycleIconSolidClassic, MotorcycleIconThin as MotorcycleIconThinClassic } from "../static/classic/m.js";
import { MotorcycleIconDefault as MotorcycleIconDefaultDuotone, MotorcycleIconLight as MotorcycleIconLightDuotone, MotorcycleIconRegular as MotorcycleIconRegularDuotone, MotorcycleIconThin as MotorcycleIconThinDuotone } from "../static/duotone/m.js";
import { MotorcycleIconLight as MotorcycleIconLightSharp, MotorcycleIconRegular as MotorcycleIconRegularSharp, MotorcycleIconSolid as MotorcycleIconSolidSharp, MotorcycleIconThin as MotorcycleIconThinSharp } from "../static/sharp/m.js";
import { MotorcycleIconLight as MotorcycleIconLightSharpDuotone, MotorcycleIconRegular as MotorcycleIconRegularSharpDuotone, MotorcycleIconSolid as MotorcycleIconSolidSharpDuotone, MotorcycleIconThin as MotorcycleIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MotorcycleIconLightClassic,
    "regular": MotorcycleIconRegularClassic,
    "solid": MotorcycleIconSolidClassic,
    "thin": MotorcycleIconThinClassic,
  },
  "duotone": {
    "default": MotorcycleIconDefaultDuotone,
    "light": MotorcycleIconLightDuotone,
    "regular": MotorcycleIconRegularDuotone,
    "thin": MotorcycleIconThinDuotone,
  },
  "sharp": {
    "light": MotorcycleIconLightSharp,
    "regular": MotorcycleIconRegularSharp,
    "solid": MotorcycleIconSolidSharp,
    "thin": MotorcycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": MotorcycleIconLightSharpDuotone,
    "regular": MotorcycleIconRegularSharpDuotone,
    "solid": MotorcycleIconSolidSharpDuotone,
    "thin": MotorcycleIconThinSharpDuotone,
  },
};

export const MotorcycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
