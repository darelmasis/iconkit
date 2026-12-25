import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassArrowRightIconLight as MagnifyingGlassArrowRightIconLightClassic, MagnifyingGlassArrowRightIconRegular as MagnifyingGlassArrowRightIconRegularClassic, MagnifyingGlassArrowRightIconSolid as MagnifyingGlassArrowRightIconSolidClassic, MagnifyingGlassArrowRightIconThin as MagnifyingGlassArrowRightIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassArrowRightIconDefault as MagnifyingGlassArrowRightIconDefaultDuotone, MagnifyingGlassArrowRightIconLight as MagnifyingGlassArrowRightIconLightDuotone, MagnifyingGlassArrowRightIconRegular as MagnifyingGlassArrowRightIconRegularDuotone, MagnifyingGlassArrowRightIconThin as MagnifyingGlassArrowRightIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassArrowRightIconLight as MagnifyingGlassArrowRightIconLightSharp, MagnifyingGlassArrowRightIconRegular as MagnifyingGlassArrowRightIconRegularSharp, MagnifyingGlassArrowRightIconSolid as MagnifyingGlassArrowRightIconSolidSharp, MagnifyingGlassArrowRightIconThin as MagnifyingGlassArrowRightIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassArrowRightIconLight as MagnifyingGlassArrowRightIconLightSharpDuotone, MagnifyingGlassArrowRightIconRegular as MagnifyingGlassArrowRightIconRegularSharpDuotone, MagnifyingGlassArrowRightIconSolid as MagnifyingGlassArrowRightIconSolidSharpDuotone, MagnifyingGlassArrowRightIconThin as MagnifyingGlassArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassArrowRightIconLightClassic,
    "regular": MagnifyingGlassArrowRightIconRegularClassic,
    "solid": MagnifyingGlassArrowRightIconSolidClassic,
    "thin": MagnifyingGlassArrowRightIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassArrowRightIconDefaultDuotone,
    "light": MagnifyingGlassArrowRightIconLightDuotone,
    "regular": MagnifyingGlassArrowRightIconRegularDuotone,
    "thin": MagnifyingGlassArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassArrowRightIconLightSharp,
    "regular": MagnifyingGlassArrowRightIconRegularSharp,
    "solid": MagnifyingGlassArrowRightIconSolidSharp,
    "thin": MagnifyingGlassArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassArrowRightIconLightSharpDuotone,
    "regular": MagnifyingGlassArrowRightIconRegularSharpDuotone,
    "solid": MagnifyingGlassArrowRightIconSolidSharpDuotone,
    "thin": MagnifyingGlassArrowRightIconThinSharpDuotone,
  },
};

export const MagnifyingGlassArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
