import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BreadSliceIconLight as BreadSliceIconLightClassic, BreadSliceIconRegular as BreadSliceIconRegularClassic, BreadSliceIconSolid as BreadSliceIconSolidClassic, BreadSliceIconThin as BreadSliceIconThinClassic } from "../static/classic/b.js";
import { BreadSliceIconDefault as BreadSliceIconDefaultDuotone, BreadSliceIconLight as BreadSliceIconLightDuotone, BreadSliceIconRegular as BreadSliceIconRegularDuotone, BreadSliceIconThin as BreadSliceIconThinDuotone } from "../static/duotone/b.js";
import { BreadSliceIconLight as BreadSliceIconLightSharp, BreadSliceIconRegular as BreadSliceIconRegularSharp, BreadSliceIconSolid as BreadSliceIconSolidSharp, BreadSliceIconThin as BreadSliceIconThinSharp } from "../static/sharp/b.js";
import { BreadSliceIconLight as BreadSliceIconLightSharpDuotone, BreadSliceIconRegular as BreadSliceIconRegularSharpDuotone, BreadSliceIconSolid as BreadSliceIconSolidSharpDuotone, BreadSliceIconThin as BreadSliceIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BreadSliceIconLightClassic,
    "regular": BreadSliceIconRegularClassic,
    "solid": BreadSliceIconSolidClassic,
    "thin": BreadSliceIconThinClassic,
  },
  "duotone": {
    "default": BreadSliceIconDefaultDuotone,
    "light": BreadSliceIconLightDuotone,
    "regular": BreadSliceIconRegularDuotone,
    "thin": BreadSliceIconThinDuotone,
  },
  "sharp": {
    "light": BreadSliceIconLightSharp,
    "regular": BreadSliceIconRegularSharp,
    "solid": BreadSliceIconSolidSharp,
    "thin": BreadSliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": BreadSliceIconLightSharpDuotone,
    "regular": BreadSliceIconRegularSharpDuotone,
    "solid": BreadSliceIconSolidSharpDuotone,
    "thin": BreadSliceIconThinSharpDuotone,
  },
};

export const BreadSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
