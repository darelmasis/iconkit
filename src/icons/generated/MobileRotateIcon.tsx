import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileRotateIconLight as MobileRotateIconLightClassic, MobileRotateIconRegular as MobileRotateIconRegularClassic, MobileRotateIconSolid as MobileRotateIconSolidClassic, MobileRotateIconThin as MobileRotateIconThinClassic } from "../static/classic/m.js";
import { MobileRotateIconDefault as MobileRotateIconDefaultDuotone, MobileRotateIconLight as MobileRotateIconLightDuotone, MobileRotateIconRegular as MobileRotateIconRegularDuotone, MobileRotateIconThin as MobileRotateIconThinDuotone } from "../static/duotone/m.js";
import { MobileRotateIconLight as MobileRotateIconLightSharp, MobileRotateIconRegular as MobileRotateIconRegularSharp, MobileRotateIconSolid as MobileRotateIconSolidSharp, MobileRotateIconThin as MobileRotateIconThinSharp } from "../static/sharp/m.js";
import { MobileRotateIconLight as MobileRotateIconLightSharpDuotone, MobileRotateIconRegular as MobileRotateIconRegularSharpDuotone, MobileRotateIconSolid as MobileRotateIconSolidSharpDuotone, MobileRotateIconThin as MobileRotateIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileRotateIconLightClassic,
    "regular": MobileRotateIconRegularClassic,
    "solid": MobileRotateIconSolidClassic,
    "thin": MobileRotateIconThinClassic,
  },
  "duotone": {
    "default": MobileRotateIconDefaultDuotone,
    "light": MobileRotateIconLightDuotone,
    "regular": MobileRotateIconRegularDuotone,
    "thin": MobileRotateIconThinDuotone,
  },
  "sharp": {
    "light": MobileRotateIconLightSharp,
    "regular": MobileRotateIconRegularSharp,
    "solid": MobileRotateIconSolidSharp,
    "thin": MobileRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileRotateIconLightSharpDuotone,
    "regular": MobileRotateIconRegularSharpDuotone,
    "solid": MobileRotateIconSolidSharpDuotone,
    "thin": MobileRotateIconThinSharpDuotone,
  },
};

export const MobileRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
