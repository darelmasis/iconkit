import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseLockIconLight as HouseLockIconLightClassic, HouseLockIconRegular as HouseLockIconRegularClassic, HouseLockIconSolid as HouseLockIconSolidClassic, HouseLockIconThin as HouseLockIconThinClassic } from "../static/classic/h.js";
import { HouseLockIconDefault as HouseLockIconDefaultDuotone, HouseLockIconLight as HouseLockIconLightDuotone, HouseLockIconRegular as HouseLockIconRegularDuotone, HouseLockIconThin as HouseLockIconThinDuotone } from "../static/duotone/h.js";
import { HouseLockIconLight as HouseLockIconLightSharp, HouseLockIconRegular as HouseLockIconRegularSharp, HouseLockIconSolid as HouseLockIconSolidSharp, HouseLockIconThin as HouseLockIconThinSharp } from "../static/sharp/h.js";
import { HouseLockIconLight as HouseLockIconLightSharpDuotone, HouseLockIconRegular as HouseLockIconRegularSharpDuotone, HouseLockIconSolid as HouseLockIconSolidSharpDuotone, HouseLockIconThin as HouseLockIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseLockIconLightClassic,
    "regular": HouseLockIconRegularClassic,
    "solid": HouseLockIconSolidClassic,
    "thin": HouseLockIconThinClassic,
  },
  "duotone": {
    "default": HouseLockIconDefaultDuotone,
    "light": HouseLockIconLightDuotone,
    "regular": HouseLockIconRegularDuotone,
    "thin": HouseLockIconThinDuotone,
  },
  "sharp": {
    "light": HouseLockIconLightSharp,
    "regular": HouseLockIconRegularSharp,
    "solid": HouseLockIconSolidSharp,
    "thin": HouseLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseLockIconLightSharpDuotone,
    "regular": HouseLockIconRegularSharpDuotone,
    "solid": HouseLockIconSolidSharpDuotone,
    "thin": HouseLockIconThinSharpDuotone,
  },
};

export const HouseLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
