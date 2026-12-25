import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseLaptopIconLight as HouseLaptopIconLightClassic, HouseLaptopIconRegular as HouseLaptopIconRegularClassic, HouseLaptopIconSolid as HouseLaptopIconSolidClassic, HouseLaptopIconThin as HouseLaptopIconThinClassic } from "../static/classic/h.js";
import { HouseLaptopIconDefault as HouseLaptopIconDefaultDuotone, HouseLaptopIconLight as HouseLaptopIconLightDuotone, HouseLaptopIconRegular as HouseLaptopIconRegularDuotone, HouseLaptopIconThin as HouseLaptopIconThinDuotone } from "../static/duotone/h.js";
import { HouseLaptopIconLight as HouseLaptopIconLightSharp, HouseLaptopIconRegular as HouseLaptopIconRegularSharp, HouseLaptopIconSolid as HouseLaptopIconSolidSharp, HouseLaptopIconThin as HouseLaptopIconThinSharp } from "../static/sharp/h.js";
import { HouseLaptopIconLight as HouseLaptopIconLightSharpDuotone, HouseLaptopIconRegular as HouseLaptopIconRegularSharpDuotone, HouseLaptopIconSolid as HouseLaptopIconSolidSharpDuotone, HouseLaptopIconThin as HouseLaptopIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseLaptopIconLightClassic,
    "regular": HouseLaptopIconRegularClassic,
    "solid": HouseLaptopIconSolidClassic,
    "thin": HouseLaptopIconThinClassic,
  },
  "duotone": {
    "default": HouseLaptopIconDefaultDuotone,
    "light": HouseLaptopIconLightDuotone,
    "regular": HouseLaptopIconRegularDuotone,
    "thin": HouseLaptopIconThinDuotone,
  },
  "sharp": {
    "light": HouseLaptopIconLightSharp,
    "regular": HouseLaptopIconRegularSharp,
    "solid": HouseLaptopIconSolidSharp,
    "thin": HouseLaptopIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseLaptopIconLightSharpDuotone,
    "regular": HouseLaptopIconRegularSharpDuotone,
    "solid": HouseLaptopIconSolidSharpDuotone,
    "thin": HouseLaptopIconThinSharpDuotone,
  },
};

export const HouseLaptopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
