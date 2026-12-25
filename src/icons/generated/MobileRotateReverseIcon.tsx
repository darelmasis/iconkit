import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileRotateReverseIconLight as MobileRotateReverseIconLightClassic, MobileRotateReverseIconRegular as MobileRotateReverseIconRegularClassic, MobileRotateReverseIconSolid as MobileRotateReverseIconSolidClassic, MobileRotateReverseIconThin as MobileRotateReverseIconThinClassic } from "../static/classic/m.js";
import { MobileRotateReverseIconDefault as MobileRotateReverseIconDefaultDuotone, MobileRotateReverseIconLight as MobileRotateReverseIconLightDuotone, MobileRotateReverseIconRegular as MobileRotateReverseIconRegularDuotone, MobileRotateReverseIconThin as MobileRotateReverseIconThinDuotone } from "../static/duotone/m.js";
import { MobileRotateReverseIconLight as MobileRotateReverseIconLightSharp, MobileRotateReverseIconRegular as MobileRotateReverseIconRegularSharp, MobileRotateReverseIconSolid as MobileRotateReverseIconSolidSharp, MobileRotateReverseIconThin as MobileRotateReverseIconThinSharp } from "../static/sharp/m.js";
import { MobileRotateReverseIconLight as MobileRotateReverseIconLightSharpDuotone, MobileRotateReverseIconRegular as MobileRotateReverseIconRegularSharpDuotone, MobileRotateReverseIconSolid as MobileRotateReverseIconSolidSharpDuotone, MobileRotateReverseIconThin as MobileRotateReverseIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileRotateReverseIconLightClassic,
    "regular": MobileRotateReverseIconRegularClassic,
    "solid": MobileRotateReverseIconSolidClassic,
    "thin": MobileRotateReverseIconThinClassic,
  },
  "duotone": {
    "default": MobileRotateReverseIconDefaultDuotone,
    "light": MobileRotateReverseIconLightDuotone,
    "regular": MobileRotateReverseIconRegularDuotone,
    "thin": MobileRotateReverseIconThinDuotone,
  },
  "sharp": {
    "light": MobileRotateReverseIconLightSharp,
    "regular": MobileRotateReverseIconRegularSharp,
    "solid": MobileRotateReverseIconSolidSharp,
    "thin": MobileRotateReverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileRotateReverseIconLightSharpDuotone,
    "regular": MobileRotateReverseIconRegularSharpDuotone,
    "solid": MobileRotateReverseIconSolidSharpDuotone,
    "thin": MobileRotateReverseIconThinSharpDuotone,
  },
};

export const MobileRotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
