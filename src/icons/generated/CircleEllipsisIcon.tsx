import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEllipsisIconLight as CircleEllipsisIconLightClassic, CircleEllipsisIconRegular as CircleEllipsisIconRegularClassic, CircleEllipsisIconSolid as CircleEllipsisIconSolidClassic, CircleEllipsisIconThin as CircleEllipsisIconThinClassic } from "../static/classic/c.js";
import { CircleEllipsisIconDefault as CircleEllipsisIconDefaultDuotone, CircleEllipsisIconLight as CircleEllipsisIconLightDuotone, CircleEllipsisIconRegular as CircleEllipsisIconRegularDuotone, CircleEllipsisIconThin as CircleEllipsisIconThinDuotone } from "../static/duotone/c.js";
import { CircleEllipsisIconLight as CircleEllipsisIconLightSharp, CircleEllipsisIconRegular as CircleEllipsisIconRegularSharp, CircleEllipsisIconSolid as CircleEllipsisIconSolidSharp, CircleEllipsisIconThin as CircleEllipsisIconThinSharp } from "../static/sharp/c.js";
import { CircleEllipsisIconLight as CircleEllipsisIconLightSharpDuotone, CircleEllipsisIconRegular as CircleEllipsisIconRegularSharpDuotone, CircleEllipsisIconSolid as CircleEllipsisIconSolidSharpDuotone, CircleEllipsisIconThin as CircleEllipsisIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEllipsisIconLightClassic,
    "regular": CircleEllipsisIconRegularClassic,
    "solid": CircleEllipsisIconSolidClassic,
    "thin": CircleEllipsisIconThinClassic,
  },
  "duotone": {
    "default": CircleEllipsisIconDefaultDuotone,
    "light": CircleEllipsisIconLightDuotone,
    "regular": CircleEllipsisIconRegularDuotone,
    "thin": CircleEllipsisIconThinDuotone,
  },
  "sharp": {
    "light": CircleEllipsisIconLightSharp,
    "regular": CircleEllipsisIconRegularSharp,
    "solid": CircleEllipsisIconSolidSharp,
    "thin": CircleEllipsisIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEllipsisIconLightSharpDuotone,
    "regular": CircleEllipsisIconRegularSharpDuotone,
    "solid": CircleEllipsisIconSolidSharpDuotone,
    "thin": CircleEllipsisIconThinSharpDuotone,
  },
};

export const CircleEllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
