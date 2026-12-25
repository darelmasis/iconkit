import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileAltIconLight as MobileAltIconLightClassic, MobileAltIconRegular as MobileAltIconRegularClassic, MobileAltIconSolid as MobileAltIconSolidClassic, MobileAltIconThin as MobileAltIconThinClassic } from "../static/classic/m.js";
import { MobileAltIconDefault as MobileAltIconDefaultDuotone, MobileAltIconLight as MobileAltIconLightDuotone, MobileAltIconRegular as MobileAltIconRegularDuotone, MobileAltIconThin as MobileAltIconThinDuotone } from "../static/duotone/m.js";
import { MobileAltIconLight as MobileAltIconLightSharp, MobileAltIconRegular as MobileAltIconRegularSharp, MobileAltIconSolid as MobileAltIconSolidSharp, MobileAltIconThin as MobileAltIconThinSharp } from "../static/sharp/m.js";
import { MobileAltIconLight as MobileAltIconLightSharpDuotone, MobileAltIconRegular as MobileAltIconRegularSharpDuotone, MobileAltIconSolid as MobileAltIconSolidSharpDuotone, MobileAltIconThin as MobileAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileAltIconLightClassic,
    "regular": MobileAltIconRegularClassic,
    "solid": MobileAltIconSolidClassic,
    "thin": MobileAltIconThinClassic,
  },
  "duotone": {
    "default": MobileAltIconDefaultDuotone,
    "light": MobileAltIconLightDuotone,
    "regular": MobileAltIconRegularDuotone,
    "thin": MobileAltIconThinDuotone,
  },
  "sharp": {
    "light": MobileAltIconLightSharp,
    "regular": MobileAltIconRegularSharp,
    "solid": MobileAltIconSolidSharp,
    "thin": MobileAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileAltIconLightSharpDuotone,
    "regular": MobileAltIconRegularSharpDuotone,
    "solid": MobileAltIconSolidSharpDuotone,
    "thin": MobileAltIconThinSharpDuotone,
  },
};

export const MobileAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
