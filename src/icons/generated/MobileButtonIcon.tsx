import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileButtonIconLight as MobileButtonIconLightClassic, MobileButtonIconRegular as MobileButtonIconRegularClassic, MobileButtonIconSolid as MobileButtonIconSolidClassic, MobileButtonIconThin as MobileButtonIconThinClassic } from "../static/classic/m.js";
import { MobileButtonIconDefault as MobileButtonIconDefaultDuotone, MobileButtonIconLight as MobileButtonIconLightDuotone, MobileButtonIconRegular as MobileButtonIconRegularDuotone, MobileButtonIconThin as MobileButtonIconThinDuotone } from "../static/duotone/m.js";
import { MobileButtonIconLight as MobileButtonIconLightSharp, MobileButtonIconRegular as MobileButtonIconRegularSharp, MobileButtonIconSolid as MobileButtonIconSolidSharp, MobileButtonIconThin as MobileButtonIconThinSharp } from "../static/sharp/m.js";
import { MobileButtonIconLight as MobileButtonIconLightSharpDuotone, MobileButtonIconRegular as MobileButtonIconRegularSharpDuotone, MobileButtonIconSolid as MobileButtonIconSolidSharpDuotone, MobileButtonIconThin as MobileButtonIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileButtonIconLightClassic,
    "regular": MobileButtonIconRegularClassic,
    "solid": MobileButtonIconSolidClassic,
    "thin": MobileButtonIconThinClassic,
  },
  "duotone": {
    "default": MobileButtonIconDefaultDuotone,
    "light": MobileButtonIconLightDuotone,
    "regular": MobileButtonIconRegularDuotone,
    "thin": MobileButtonIconThinDuotone,
  },
  "sharp": {
    "light": MobileButtonIconLightSharp,
    "regular": MobileButtonIconRegularSharp,
    "solid": MobileButtonIconSolidSharp,
    "thin": MobileButtonIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileButtonIconLightSharpDuotone,
    "regular": MobileButtonIconRegularSharpDuotone,
    "solid": MobileButtonIconSolidSharpDuotone,
    "thin": MobileButtonIconThinSharpDuotone,
  },
};

export const MobileButtonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
