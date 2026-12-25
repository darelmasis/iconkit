import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FishingRodIconLight as FishingRodIconLightClassic, FishingRodIconRegular as FishingRodIconRegularClassic, FishingRodIconSolid as FishingRodIconSolidClassic, FishingRodIconThin as FishingRodIconThinClassic } from "../static/classic/f.js";
import { FishingRodIconDefault as FishingRodIconDefaultDuotone, FishingRodIconLight as FishingRodIconLightDuotone, FishingRodIconRegular as FishingRodIconRegularDuotone, FishingRodIconThin as FishingRodIconThinDuotone } from "../static/duotone/f.js";
import { FishingRodIconLight as FishingRodIconLightSharp, FishingRodIconRegular as FishingRodIconRegularSharp, FishingRodIconSolid as FishingRodIconSolidSharp, FishingRodIconThin as FishingRodIconThinSharp } from "../static/sharp/f.js";
import { FishingRodIconLight as FishingRodIconLightSharpDuotone, FishingRodIconRegular as FishingRodIconRegularSharpDuotone, FishingRodIconSolid as FishingRodIconSolidSharpDuotone, FishingRodIconThin as FishingRodIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FishingRodIconLightClassic,
    "regular": FishingRodIconRegularClassic,
    "solid": FishingRodIconSolidClassic,
    "thin": FishingRodIconThinClassic,
  },
  "duotone": {
    "default": FishingRodIconDefaultDuotone,
    "light": FishingRodIconLightDuotone,
    "regular": FishingRodIconRegularDuotone,
    "thin": FishingRodIconThinDuotone,
  },
  "sharp": {
    "light": FishingRodIconLightSharp,
    "regular": FishingRodIconRegularSharp,
    "solid": FishingRodIconSolidSharp,
    "thin": FishingRodIconThinSharp,
  },
  "sharp-duotone": {
    "light": FishingRodIconLightSharpDuotone,
    "regular": FishingRodIconRegularSharpDuotone,
    "solid": FishingRodIconSolidSharpDuotone,
    "thin": FishingRodIconThinSharpDuotone,
  },
};

export const FishingRodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
