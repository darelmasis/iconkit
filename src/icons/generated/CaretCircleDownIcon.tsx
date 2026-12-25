import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretCircleDownIconLight as CaretCircleDownIconLightClassic, CaretCircleDownIconRegular as CaretCircleDownIconRegularClassic, CaretCircleDownIconSolid as CaretCircleDownIconSolidClassic, CaretCircleDownIconThin as CaretCircleDownIconThinClassic } from "../static/classic/c.js";
import { CaretCircleDownIconDefault as CaretCircleDownIconDefaultDuotone, CaretCircleDownIconLight as CaretCircleDownIconLightDuotone, CaretCircleDownIconRegular as CaretCircleDownIconRegularDuotone, CaretCircleDownIconThin as CaretCircleDownIconThinDuotone } from "../static/duotone/c.js";
import { CaretCircleDownIconLight as CaretCircleDownIconLightSharp, CaretCircleDownIconRegular as CaretCircleDownIconRegularSharp, CaretCircleDownIconSolid as CaretCircleDownIconSolidSharp, CaretCircleDownIconThin as CaretCircleDownIconThinSharp } from "../static/sharp/c.js";
import { CaretCircleDownIconLight as CaretCircleDownIconLightSharpDuotone, CaretCircleDownIconRegular as CaretCircleDownIconRegularSharpDuotone, CaretCircleDownIconSolid as CaretCircleDownIconSolidSharpDuotone, CaretCircleDownIconThin as CaretCircleDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretCircleDownIconLightClassic,
    "regular": CaretCircleDownIconRegularClassic,
    "solid": CaretCircleDownIconSolidClassic,
    "thin": CaretCircleDownIconThinClassic,
  },
  "duotone": {
    "default": CaretCircleDownIconDefaultDuotone,
    "light": CaretCircleDownIconLightDuotone,
    "regular": CaretCircleDownIconRegularDuotone,
    "thin": CaretCircleDownIconThinDuotone,
  },
  "sharp": {
    "light": CaretCircleDownIconLightSharp,
    "regular": CaretCircleDownIconRegularSharp,
    "solid": CaretCircleDownIconSolidSharp,
    "thin": CaretCircleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretCircleDownIconLightSharpDuotone,
    "regular": CaretCircleDownIconRegularSharpDuotone,
    "solid": CaretCircleDownIconSolidSharpDuotone,
    "thin": CaretCircleDownIconThinSharpDuotone,
  },
};

export const CaretCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
