import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BreadSliceButterIconLight as BreadSliceButterIconLightClassic, BreadSliceButterIconRegular as BreadSliceButterIconRegularClassic, BreadSliceButterIconSolid as BreadSliceButterIconSolidClassic, BreadSliceButterIconThin as BreadSliceButterIconThinClassic } from "../static/classic/b.js";
import { BreadSliceButterIconDefault as BreadSliceButterIconDefaultDuotone, BreadSliceButterIconLight as BreadSliceButterIconLightDuotone, BreadSliceButterIconRegular as BreadSliceButterIconRegularDuotone, BreadSliceButterIconThin as BreadSliceButterIconThinDuotone } from "../static/duotone/b.js";
import { BreadSliceButterIconLight as BreadSliceButterIconLightSharp, BreadSliceButterIconRegular as BreadSliceButterIconRegularSharp, BreadSliceButterIconSolid as BreadSliceButterIconSolidSharp, BreadSliceButterIconThin as BreadSliceButterIconThinSharp } from "../static/sharp/b.js";
import { BreadSliceButterIconLight as BreadSliceButterIconLightSharpDuotone, BreadSliceButterIconRegular as BreadSliceButterIconRegularSharpDuotone, BreadSliceButterIconSolid as BreadSliceButterIconSolidSharpDuotone, BreadSliceButterIconThin as BreadSliceButterIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BreadSliceButterIconLightClassic,
    "regular": BreadSliceButterIconRegularClassic,
    "solid": BreadSliceButterIconSolidClassic,
    "thin": BreadSliceButterIconThinClassic,
  },
  "duotone": {
    "default": BreadSliceButterIconDefaultDuotone,
    "light": BreadSliceButterIconLightDuotone,
    "regular": BreadSliceButterIconRegularDuotone,
    "thin": BreadSliceButterIconThinDuotone,
  },
  "sharp": {
    "light": BreadSliceButterIconLightSharp,
    "regular": BreadSliceButterIconRegularSharp,
    "solid": BreadSliceButterIconSolidSharp,
    "thin": BreadSliceButterIconThinSharp,
  },
  "sharp-duotone": {
    "light": BreadSliceButterIconLightSharpDuotone,
    "regular": BreadSliceButterIconRegularSharpDuotone,
    "solid": BreadSliceButterIconSolidSharpDuotone,
    "thin": BreadSliceButterIconThinSharpDuotone,
  },
};

export const BreadSliceButterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
