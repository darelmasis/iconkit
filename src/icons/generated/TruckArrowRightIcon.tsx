import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckArrowRightIconLight as TruckArrowRightIconLightClassic, TruckArrowRightIconRegular as TruckArrowRightIconRegularClassic, TruckArrowRightIconSolid as TruckArrowRightIconSolidClassic, TruckArrowRightIconThin as TruckArrowRightIconThinClassic } from "../static/classic/t.js";
import { TruckArrowRightIconDefault as TruckArrowRightIconDefaultDuotone, TruckArrowRightIconLight as TruckArrowRightIconLightDuotone, TruckArrowRightIconRegular as TruckArrowRightIconRegularDuotone, TruckArrowRightIconThin as TruckArrowRightIconThinDuotone } from "../static/duotone/t.js";
import { TruckArrowRightIconLight as TruckArrowRightIconLightSharp, TruckArrowRightIconRegular as TruckArrowRightIconRegularSharp, TruckArrowRightIconSolid as TruckArrowRightIconSolidSharp, TruckArrowRightIconThin as TruckArrowRightIconThinSharp } from "../static/sharp/t.js";
import { TruckArrowRightIconLight as TruckArrowRightIconLightSharpDuotone, TruckArrowRightIconRegular as TruckArrowRightIconRegularSharpDuotone, TruckArrowRightIconSolid as TruckArrowRightIconSolidSharpDuotone, TruckArrowRightIconThin as TruckArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckArrowRightIconLightClassic,
    "regular": TruckArrowRightIconRegularClassic,
    "solid": TruckArrowRightIconSolidClassic,
    "thin": TruckArrowRightIconThinClassic,
  },
  "duotone": {
    "default": TruckArrowRightIconDefaultDuotone,
    "light": TruckArrowRightIconLightDuotone,
    "regular": TruckArrowRightIconRegularDuotone,
    "thin": TruckArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": TruckArrowRightIconLightSharp,
    "regular": TruckArrowRightIconRegularSharp,
    "solid": TruckArrowRightIconSolidSharp,
    "thin": TruckArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckArrowRightIconLightSharpDuotone,
    "regular": TruckArrowRightIconRegularSharpDuotone,
    "solid": TruckArrowRightIconSolidSharpDuotone,
    "thin": TruckArrowRightIconThinSharpDuotone,
  },
};

export const TruckArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
