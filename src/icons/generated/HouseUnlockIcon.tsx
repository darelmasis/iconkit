import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseUnlockIconLight as HouseUnlockIconLightClassic, HouseUnlockIconRegular as HouseUnlockIconRegularClassic, HouseUnlockIconSolid as HouseUnlockIconSolidClassic, HouseUnlockIconThin as HouseUnlockIconThinClassic } from "../static/classic/h.js";
import { HouseUnlockIconDefault as HouseUnlockIconDefaultDuotone, HouseUnlockIconLight as HouseUnlockIconLightDuotone, HouseUnlockIconRegular as HouseUnlockIconRegularDuotone, HouseUnlockIconThin as HouseUnlockIconThinDuotone } from "../static/duotone/h.js";
import { HouseUnlockIconLight as HouseUnlockIconLightSharp, HouseUnlockIconRegular as HouseUnlockIconRegularSharp, HouseUnlockIconSolid as HouseUnlockIconSolidSharp, HouseUnlockIconThin as HouseUnlockIconThinSharp } from "../static/sharp/h.js";
import { HouseUnlockIconLight as HouseUnlockIconLightSharpDuotone, HouseUnlockIconRegular as HouseUnlockIconRegularSharpDuotone, HouseUnlockIconSolid as HouseUnlockIconSolidSharpDuotone, HouseUnlockIconThin as HouseUnlockIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseUnlockIconLightClassic,
    "regular": HouseUnlockIconRegularClassic,
    "solid": HouseUnlockIconSolidClassic,
    "thin": HouseUnlockIconThinClassic,
  },
  "duotone": {
    "default": HouseUnlockIconDefaultDuotone,
    "light": HouseUnlockIconLightDuotone,
    "regular": HouseUnlockIconRegularDuotone,
    "thin": HouseUnlockIconThinDuotone,
  },
  "sharp": {
    "light": HouseUnlockIconLightSharp,
    "regular": HouseUnlockIconRegularSharp,
    "solid": HouseUnlockIconSolidSharp,
    "thin": HouseUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseUnlockIconLightSharpDuotone,
    "regular": HouseUnlockIconRegularSharpDuotone,
    "solid": HouseUnlockIconSolidSharpDuotone,
    "thin": HouseUnlockIconThinSharpDuotone,
  },
};

export const HouseUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
