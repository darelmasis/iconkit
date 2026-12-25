import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretCircleRightIconLight as CaretCircleRightIconLightClassic, CaretCircleRightIconRegular as CaretCircleRightIconRegularClassic, CaretCircleRightIconSolid as CaretCircleRightIconSolidClassic, CaretCircleRightIconThin as CaretCircleRightIconThinClassic } from "../static/classic/c.js";
import { CaretCircleRightIconDefault as CaretCircleRightIconDefaultDuotone, CaretCircleRightIconLight as CaretCircleRightIconLightDuotone, CaretCircleRightIconRegular as CaretCircleRightIconRegularDuotone, CaretCircleRightIconThin as CaretCircleRightIconThinDuotone } from "../static/duotone/c.js";
import { CaretCircleRightIconLight as CaretCircleRightIconLightSharp, CaretCircleRightIconRegular as CaretCircleRightIconRegularSharp, CaretCircleRightIconSolid as CaretCircleRightIconSolidSharp, CaretCircleRightIconThin as CaretCircleRightIconThinSharp } from "../static/sharp/c.js";
import { CaretCircleRightIconLight as CaretCircleRightIconLightSharpDuotone, CaretCircleRightIconRegular as CaretCircleRightIconRegularSharpDuotone, CaretCircleRightIconSolid as CaretCircleRightIconSolidSharpDuotone, CaretCircleRightIconThin as CaretCircleRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretCircleRightIconLightClassic,
    "regular": CaretCircleRightIconRegularClassic,
    "solid": CaretCircleRightIconSolidClassic,
    "thin": CaretCircleRightIconThinClassic,
  },
  "duotone": {
    "default": CaretCircleRightIconDefaultDuotone,
    "light": CaretCircleRightIconLightDuotone,
    "regular": CaretCircleRightIconRegularDuotone,
    "thin": CaretCircleRightIconThinDuotone,
  },
  "sharp": {
    "light": CaretCircleRightIconLightSharp,
    "regular": CaretCircleRightIconRegularSharp,
    "solid": CaretCircleRightIconSolidSharp,
    "thin": CaretCircleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretCircleRightIconLightSharpDuotone,
    "regular": CaretCircleRightIconRegularSharpDuotone,
    "solid": CaretCircleRightIconSolidSharpDuotone,
    "thin": CaretCircleRightIconThinSharpDuotone,
  },
};

export const CaretCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
