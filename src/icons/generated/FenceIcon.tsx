import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FenceIconLight as FenceIconLightClassic, FenceIconRegular as FenceIconRegularClassic, FenceIconSolid as FenceIconSolidClassic, FenceIconThin as FenceIconThinClassic } from "../static/classic/f.js";
import { FenceIconDefault as FenceIconDefaultDuotone, FenceIconLight as FenceIconLightDuotone, FenceIconRegular as FenceIconRegularDuotone, FenceIconThin as FenceIconThinDuotone } from "../static/duotone/f.js";
import { FenceIconLight as FenceIconLightSharp, FenceIconRegular as FenceIconRegularSharp, FenceIconSolid as FenceIconSolidSharp, FenceIconThin as FenceIconThinSharp } from "../static/sharp/f.js";
import { FenceIconLight as FenceIconLightSharpDuotone, FenceIconRegular as FenceIconRegularSharpDuotone, FenceIconSolid as FenceIconSolidSharpDuotone, FenceIconThin as FenceIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FenceIconLightClassic,
    "regular": FenceIconRegularClassic,
    "solid": FenceIconSolidClassic,
    "thin": FenceIconThinClassic,
  },
  "duotone": {
    "default": FenceIconDefaultDuotone,
    "light": FenceIconLightDuotone,
    "regular": FenceIconRegularDuotone,
    "thin": FenceIconThinDuotone,
  },
  "sharp": {
    "light": FenceIconLightSharp,
    "regular": FenceIconRegularSharp,
    "solid": FenceIconSolidSharp,
    "thin": FenceIconThinSharp,
  },
  "sharp-duotone": {
    "light": FenceIconLightSharpDuotone,
    "regular": FenceIconRegularSharpDuotone,
    "solid": FenceIconSolidSharpDuotone,
    "thin": FenceIconThinSharpDuotone,
  },
};

export const FenceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
