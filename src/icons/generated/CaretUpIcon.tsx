import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretUpIconLight as CaretUpIconLightClassic, CaretUpIconRegular as CaretUpIconRegularClassic, CaretUpIconSolid as CaretUpIconSolidClassic, CaretUpIconThin as CaretUpIconThinClassic } from "../static/classic/c.js";
import { CaretUpIconLight as CaretUpIconLightDuotone, CaretUpIconRegular as CaretUpIconRegularDuotone, CaretUpIconThin as CaretUpIconThinDuotone } from "../static/duotone/c.js";
import { CaretUpIconRegular as CaretUpIconRegularPixel } from "../static/pixel/c.js";
import { CaretUpIconLight as CaretUpIconLightSharp, CaretUpIconRegular as CaretUpIconRegularSharp, CaretUpIconSolid as CaretUpIconSolidSharp, CaretUpIconThin as CaretUpIconThinSharp } from "../static/sharp/c.js";
import { CaretUpIconLight as CaretUpIconLightSharpDuotone, CaretUpIconRegular as CaretUpIconRegularSharpDuotone, CaretUpIconThin as CaretUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretUpIconLightClassic,
    "regular": CaretUpIconRegularClassic,
    "solid": CaretUpIconSolidClassic,
    "thin": CaretUpIconThinClassic,
  },
  "duotone": {
    "light": CaretUpIconLightDuotone,
    "regular": CaretUpIconRegularDuotone,
    "thin": CaretUpIconThinDuotone,
  },
  "pixel": {
    "regular": CaretUpIconRegularPixel,
  },
  "sharp": {
    "light": CaretUpIconLightSharp,
    "regular": CaretUpIconRegularSharp,
    "solid": CaretUpIconSolidSharp,
    "thin": CaretUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretUpIconLightSharpDuotone,
    "regular": CaretUpIconRegularSharpDuotone,
    "thin": CaretUpIconThinSharpDuotone,
  },
};

export const CaretUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
