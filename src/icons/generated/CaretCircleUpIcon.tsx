import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretCircleUpIconLight as CaretCircleUpIconLightClassic, CaretCircleUpIconRegular as CaretCircleUpIconRegularClassic, CaretCircleUpIconSolid as CaretCircleUpIconSolidClassic, CaretCircleUpIconThin as CaretCircleUpIconThinClassic } from "../static/classic/c.js";
import { CaretCircleUpIconDefault as CaretCircleUpIconDefaultDuotone, CaretCircleUpIconLight as CaretCircleUpIconLightDuotone, CaretCircleUpIconRegular as CaretCircleUpIconRegularDuotone, CaretCircleUpIconThin as CaretCircleUpIconThinDuotone } from "../static/duotone/c.js";
import { CaretCircleUpIconLight as CaretCircleUpIconLightSharp, CaretCircleUpIconRegular as CaretCircleUpIconRegularSharp, CaretCircleUpIconSolid as CaretCircleUpIconSolidSharp, CaretCircleUpIconThin as CaretCircleUpIconThinSharp } from "../static/sharp/c.js";
import { CaretCircleUpIconLight as CaretCircleUpIconLightSharpDuotone, CaretCircleUpIconRegular as CaretCircleUpIconRegularSharpDuotone, CaretCircleUpIconSolid as CaretCircleUpIconSolidSharpDuotone, CaretCircleUpIconThin as CaretCircleUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretCircleUpIconLightClassic,
    "regular": CaretCircleUpIconRegularClassic,
    "solid": CaretCircleUpIconSolidClassic,
    "thin": CaretCircleUpIconThinClassic,
  },
  "duotone": {
    "default": CaretCircleUpIconDefaultDuotone,
    "light": CaretCircleUpIconLightDuotone,
    "regular": CaretCircleUpIconRegularDuotone,
    "thin": CaretCircleUpIconThinDuotone,
  },
  "sharp": {
    "light": CaretCircleUpIconLightSharp,
    "regular": CaretCircleUpIconRegularSharp,
    "solid": CaretCircleUpIconSolidSharp,
    "thin": CaretCircleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretCircleUpIconLightSharpDuotone,
    "regular": CaretCircleUpIconRegularSharpDuotone,
    "solid": CaretCircleUpIconSolidSharpDuotone,
    "thin": CaretCircleUpIconThinSharpDuotone,
  },
};

export const CaretCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
