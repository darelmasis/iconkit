import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseCrackIconLight as HouseCrackIconLightClassic, HouseCrackIconRegular as HouseCrackIconRegularClassic, HouseCrackIconSolid as HouseCrackIconSolidClassic, HouseCrackIconThin as HouseCrackIconThinClassic } from "../static/classic/h.js";
import { HouseCrackIconDefault as HouseCrackIconDefaultDuotone, HouseCrackIconLight as HouseCrackIconLightDuotone, HouseCrackIconRegular as HouseCrackIconRegularDuotone, HouseCrackIconThin as HouseCrackIconThinDuotone } from "../static/duotone/h.js";
import { HouseCrackIconLight as HouseCrackIconLightSharp, HouseCrackIconRegular as HouseCrackIconRegularSharp, HouseCrackIconSolid as HouseCrackIconSolidSharp, HouseCrackIconThin as HouseCrackIconThinSharp } from "../static/sharp/h.js";
import { HouseCrackIconLight as HouseCrackIconLightSharpDuotone, HouseCrackIconRegular as HouseCrackIconRegularSharpDuotone, HouseCrackIconSolid as HouseCrackIconSolidSharpDuotone, HouseCrackIconThin as HouseCrackIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseCrackIconLightClassic,
    "regular": HouseCrackIconRegularClassic,
    "solid": HouseCrackIconSolidClassic,
    "thin": HouseCrackIconThinClassic,
  },
  "duotone": {
    "default": HouseCrackIconDefaultDuotone,
    "light": HouseCrackIconLightDuotone,
    "regular": HouseCrackIconRegularDuotone,
    "thin": HouseCrackIconThinDuotone,
  },
  "sharp": {
    "light": HouseCrackIconLightSharp,
    "regular": HouseCrackIconRegularSharp,
    "solid": HouseCrackIconSolidSharp,
    "thin": HouseCrackIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseCrackIconLightSharpDuotone,
    "regular": HouseCrackIconRegularSharpDuotone,
    "solid": HouseCrackIconSolidSharpDuotone,
    "thin": HouseCrackIconThinSharpDuotone,
  },
};

export const HouseCrackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
