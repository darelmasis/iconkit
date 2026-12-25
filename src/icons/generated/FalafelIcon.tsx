import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FalafelIconLight as FalafelIconLightClassic, FalafelIconRegular as FalafelIconRegularClassic, FalafelIconSolid as FalafelIconSolidClassic, FalafelIconThin as FalafelIconThinClassic } from "../static/classic/f.js";
import { FalafelIconDefault as FalafelIconDefaultDuotone, FalafelIconLight as FalafelIconLightDuotone, FalafelIconRegular as FalafelIconRegularDuotone, FalafelIconThin as FalafelIconThinDuotone } from "../static/duotone/f.js";
import { FalafelIconLight as FalafelIconLightSharp, FalafelIconRegular as FalafelIconRegularSharp, FalafelIconSolid as FalafelIconSolidSharp, FalafelIconThin as FalafelIconThinSharp } from "../static/sharp/f.js";
import { FalafelIconLight as FalafelIconLightSharpDuotone, FalafelIconRegular as FalafelIconRegularSharpDuotone, FalafelIconSolid as FalafelIconSolidSharpDuotone, FalafelIconThin as FalafelIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FalafelIconLightClassic,
    "regular": FalafelIconRegularClassic,
    "solid": FalafelIconSolidClassic,
    "thin": FalafelIconThinClassic,
  },
  "duotone": {
    "default": FalafelIconDefaultDuotone,
    "light": FalafelIconLightDuotone,
    "regular": FalafelIconRegularDuotone,
    "thin": FalafelIconThinDuotone,
  },
  "sharp": {
    "light": FalafelIconLightSharp,
    "regular": FalafelIconRegularSharp,
    "solid": FalafelIconSolidSharp,
    "thin": FalafelIconThinSharp,
  },
  "sharp-duotone": {
    "light": FalafelIconLightSharpDuotone,
    "regular": FalafelIconRegularSharpDuotone,
    "solid": FalafelIconSolidSharpDuotone,
    "thin": FalafelIconThinSharpDuotone,
  },
};

export const FalafelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
