import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretLargeUpIconLight as CaretLargeUpIconLightClassic, CaretLargeUpIconRegular as CaretLargeUpIconRegularClassic, CaretLargeUpIconSolid as CaretLargeUpIconSolidClassic, CaretLargeUpIconThin as CaretLargeUpIconThinClassic } from "../static/classic/c.js";
import { CaretLargeUpIconLight as CaretLargeUpIconLightDuotone, CaretLargeUpIconRegular as CaretLargeUpIconRegularDuotone, CaretLargeUpIconThin as CaretLargeUpIconThinDuotone } from "../static/duotone/c.js";
import { CaretLargeUpIconLight as CaretLargeUpIconLightSharp, CaretLargeUpIconRegular as CaretLargeUpIconRegularSharp, CaretLargeUpIconSolid as CaretLargeUpIconSolidSharp, CaretLargeUpIconThin as CaretLargeUpIconThinSharp } from "../static/sharp/c.js";
import { CaretLargeUpIconLight as CaretLargeUpIconLightSharpDuotone, CaretLargeUpIconRegular as CaretLargeUpIconRegularSharpDuotone, CaretLargeUpIconThin as CaretLargeUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretLargeUpIconLightClassic,
    "regular": CaretLargeUpIconRegularClassic,
    "solid": CaretLargeUpIconSolidClassic,
    "thin": CaretLargeUpIconThinClassic,
  },
  "duotone": {
    "light": CaretLargeUpIconLightDuotone,
    "regular": CaretLargeUpIconRegularDuotone,
    "thin": CaretLargeUpIconThinDuotone,
  },
  "sharp": {
    "light": CaretLargeUpIconLightSharp,
    "regular": CaretLargeUpIconRegularSharp,
    "solid": CaretLargeUpIconSolidSharp,
    "thin": CaretLargeUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretLargeUpIconLightSharpDuotone,
    "regular": CaretLargeUpIconRegularSharpDuotone,
    "thin": CaretLargeUpIconThinSharpDuotone,
  },
};

export const CaretLargeUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
