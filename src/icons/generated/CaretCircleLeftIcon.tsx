import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretCircleLeftIconLight as CaretCircleLeftIconLightClassic, CaretCircleLeftIconRegular as CaretCircleLeftIconRegularClassic, CaretCircleLeftIconSolid as CaretCircleLeftIconSolidClassic, CaretCircleLeftIconThin as CaretCircleLeftIconThinClassic } from "../static/classic/c.js";
import { CaretCircleLeftIconDefault as CaretCircleLeftIconDefaultDuotone, CaretCircleLeftIconLight as CaretCircleLeftIconLightDuotone, CaretCircleLeftIconRegular as CaretCircleLeftIconRegularDuotone, CaretCircleLeftIconThin as CaretCircleLeftIconThinDuotone } from "../static/duotone/c.js";
import { CaretCircleLeftIconLight as CaretCircleLeftIconLightSharp, CaretCircleLeftIconRegular as CaretCircleLeftIconRegularSharp, CaretCircleLeftIconSolid as CaretCircleLeftIconSolidSharp, CaretCircleLeftIconThin as CaretCircleLeftIconThinSharp } from "../static/sharp/c.js";
import { CaretCircleLeftIconLight as CaretCircleLeftIconLightSharpDuotone, CaretCircleLeftIconRegular as CaretCircleLeftIconRegularSharpDuotone, CaretCircleLeftIconSolid as CaretCircleLeftIconSolidSharpDuotone, CaretCircleLeftIconThin as CaretCircleLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretCircleLeftIconLightClassic,
    "regular": CaretCircleLeftIconRegularClassic,
    "solid": CaretCircleLeftIconSolidClassic,
    "thin": CaretCircleLeftIconThinClassic,
  },
  "duotone": {
    "default": CaretCircleLeftIconDefaultDuotone,
    "light": CaretCircleLeftIconLightDuotone,
    "regular": CaretCircleLeftIconRegularDuotone,
    "thin": CaretCircleLeftIconThinDuotone,
  },
  "sharp": {
    "light": CaretCircleLeftIconLightSharp,
    "regular": CaretCircleLeftIconRegularSharp,
    "solid": CaretCircleLeftIconSolidSharp,
    "thin": CaretCircleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretCircleLeftIconLightSharpDuotone,
    "regular": CaretCircleLeftIconRegularSharpDuotone,
    "solid": CaretCircleLeftIconSolidSharpDuotone,
    "thin": CaretCircleLeftIconThinSharpDuotone,
  },
};

export const CaretCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
