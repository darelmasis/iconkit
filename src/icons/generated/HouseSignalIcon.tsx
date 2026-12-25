import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseSignalIconLight as HouseSignalIconLightClassic, HouseSignalIconRegular as HouseSignalIconRegularClassic, HouseSignalIconSolid as HouseSignalIconSolidClassic, HouseSignalIconThin as HouseSignalIconThinClassic } from "../static/classic/h.js";
import { HouseSignalIconDefault as HouseSignalIconDefaultDuotone, HouseSignalIconLight as HouseSignalIconLightDuotone, HouseSignalIconRegular as HouseSignalIconRegularDuotone, HouseSignalIconThin as HouseSignalIconThinDuotone } from "../static/duotone/h.js";
import { HouseSignalIconLight as HouseSignalIconLightSharp, HouseSignalIconRegular as HouseSignalIconRegularSharp, HouseSignalIconSolid as HouseSignalIconSolidSharp, HouseSignalIconThin as HouseSignalIconThinSharp } from "../static/sharp/h.js";
import { HouseSignalIconLight as HouseSignalIconLightSharpDuotone, HouseSignalIconRegular as HouseSignalIconRegularSharpDuotone, HouseSignalIconSolid as HouseSignalIconSolidSharpDuotone, HouseSignalIconThin as HouseSignalIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseSignalIconLightClassic,
    "regular": HouseSignalIconRegularClassic,
    "solid": HouseSignalIconSolidClassic,
    "thin": HouseSignalIconThinClassic,
  },
  "duotone": {
    "default": HouseSignalIconDefaultDuotone,
    "light": HouseSignalIconLightDuotone,
    "regular": HouseSignalIconRegularDuotone,
    "thin": HouseSignalIconThinDuotone,
  },
  "sharp": {
    "light": HouseSignalIconLightSharp,
    "regular": HouseSignalIconRegularSharp,
    "solid": HouseSignalIconSolidSharp,
    "thin": HouseSignalIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseSignalIconLightSharpDuotone,
    "regular": HouseSignalIconRegularSharpDuotone,
    "solid": HouseSignalIconSolidSharpDuotone,
    "thin": HouseSignalIconThinSharpDuotone,
  },
};

export const HouseSignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
