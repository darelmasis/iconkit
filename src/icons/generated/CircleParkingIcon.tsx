import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleParkingIconLight as CircleParkingIconLightClassic, CircleParkingIconRegular as CircleParkingIconRegularClassic, CircleParkingIconSolid as CircleParkingIconSolidClassic, CircleParkingIconThin as CircleParkingIconThinClassic } from "../static/classic/c.js";
import { CircleParkingIconDefault as CircleParkingIconDefaultDuotone, CircleParkingIconLight as CircleParkingIconLightDuotone, CircleParkingIconRegular as CircleParkingIconRegularDuotone, CircleParkingIconThin as CircleParkingIconThinDuotone } from "../static/duotone/c.js";
import { CircleParkingIconLight as CircleParkingIconLightSharp, CircleParkingIconRegular as CircleParkingIconRegularSharp, CircleParkingIconSolid as CircleParkingIconSolidSharp, CircleParkingIconThin as CircleParkingIconThinSharp } from "../static/sharp/c.js";
import { CircleParkingIconLight as CircleParkingIconLightSharpDuotone, CircleParkingIconRegular as CircleParkingIconRegularSharpDuotone, CircleParkingIconSolid as CircleParkingIconSolidSharpDuotone, CircleParkingIconThin as CircleParkingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleParkingIconLightClassic,
    "regular": CircleParkingIconRegularClassic,
    "solid": CircleParkingIconSolidClassic,
    "thin": CircleParkingIconThinClassic,
  },
  "duotone": {
    "default": CircleParkingIconDefaultDuotone,
    "light": CircleParkingIconLightDuotone,
    "regular": CircleParkingIconRegularDuotone,
    "thin": CircleParkingIconThinDuotone,
  },
  "sharp": {
    "light": CircleParkingIconLightSharp,
    "regular": CircleParkingIconRegularSharp,
    "solid": CircleParkingIconSolidSharp,
    "thin": CircleParkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleParkingIconLightSharpDuotone,
    "regular": CircleParkingIconRegularSharpDuotone,
    "solid": CircleParkingIconSolidSharpDuotone,
    "thin": CircleParkingIconThinSharpDuotone,
  },
};

export const CircleParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
