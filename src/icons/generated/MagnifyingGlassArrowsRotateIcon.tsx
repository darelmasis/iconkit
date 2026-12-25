import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassArrowsRotateIconLight as MagnifyingGlassArrowsRotateIconLightClassic, MagnifyingGlassArrowsRotateIconRegular as MagnifyingGlassArrowsRotateIconRegularClassic, MagnifyingGlassArrowsRotateIconSolid as MagnifyingGlassArrowsRotateIconSolidClassic, MagnifyingGlassArrowsRotateIconThin as MagnifyingGlassArrowsRotateIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassArrowsRotateIconDefault as MagnifyingGlassArrowsRotateIconDefaultDuotone, MagnifyingGlassArrowsRotateIconLight as MagnifyingGlassArrowsRotateIconLightDuotone, MagnifyingGlassArrowsRotateIconRegular as MagnifyingGlassArrowsRotateIconRegularDuotone, MagnifyingGlassArrowsRotateIconThin as MagnifyingGlassArrowsRotateIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassArrowsRotateIconLight as MagnifyingGlassArrowsRotateIconLightSharp, MagnifyingGlassArrowsRotateIconRegular as MagnifyingGlassArrowsRotateIconRegularSharp, MagnifyingGlassArrowsRotateIconSolid as MagnifyingGlassArrowsRotateIconSolidSharp, MagnifyingGlassArrowsRotateIconThin as MagnifyingGlassArrowsRotateIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassArrowsRotateIconLight as MagnifyingGlassArrowsRotateIconLightSharpDuotone, MagnifyingGlassArrowsRotateIconRegular as MagnifyingGlassArrowsRotateIconRegularSharpDuotone, MagnifyingGlassArrowsRotateIconSolid as MagnifyingGlassArrowsRotateIconSolidSharpDuotone, MagnifyingGlassArrowsRotateIconThin as MagnifyingGlassArrowsRotateIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassArrowsRotateIconLightClassic,
    "regular": MagnifyingGlassArrowsRotateIconRegularClassic,
    "solid": MagnifyingGlassArrowsRotateIconSolidClassic,
    "thin": MagnifyingGlassArrowsRotateIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassArrowsRotateIconDefaultDuotone,
    "light": MagnifyingGlassArrowsRotateIconLightDuotone,
    "regular": MagnifyingGlassArrowsRotateIconRegularDuotone,
    "thin": MagnifyingGlassArrowsRotateIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassArrowsRotateIconLightSharp,
    "regular": MagnifyingGlassArrowsRotateIconRegularSharp,
    "solid": MagnifyingGlassArrowsRotateIconSolidSharp,
    "thin": MagnifyingGlassArrowsRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassArrowsRotateIconLightSharpDuotone,
    "regular": MagnifyingGlassArrowsRotateIconRegularSharpDuotone,
    "solid": MagnifyingGlassArrowsRotateIconSolidSharpDuotone,
    "thin": MagnifyingGlassArrowsRotateIconThinSharpDuotone,
  },
};

export const MagnifyingGlassArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
