import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleEllipsisVerticalIconLight as CircleEllipsisVerticalIconLightClassic, CircleEllipsisVerticalIconRegular as CircleEllipsisVerticalIconRegularClassic, CircleEllipsisVerticalIconSolid as CircleEllipsisVerticalIconSolidClassic, CircleEllipsisVerticalIconThin as CircleEllipsisVerticalIconThinClassic } from "../static/classic/c.js";
import { CircleEllipsisVerticalIconDefault as CircleEllipsisVerticalIconDefaultDuotone, CircleEllipsisVerticalIconLight as CircleEllipsisVerticalIconLightDuotone, CircleEllipsisVerticalIconRegular as CircleEllipsisVerticalIconRegularDuotone, CircleEllipsisVerticalIconThin as CircleEllipsisVerticalIconThinDuotone } from "../static/duotone/c.js";
import { CircleEllipsisVerticalIconLight as CircleEllipsisVerticalIconLightSharp, CircleEllipsisVerticalIconRegular as CircleEllipsisVerticalIconRegularSharp, CircleEllipsisVerticalIconSolid as CircleEllipsisVerticalIconSolidSharp, CircleEllipsisVerticalIconThin as CircleEllipsisVerticalIconThinSharp } from "../static/sharp/c.js";
import { CircleEllipsisVerticalIconLight as CircleEllipsisVerticalIconLightSharpDuotone, CircleEllipsisVerticalIconRegular as CircleEllipsisVerticalIconRegularSharpDuotone, CircleEllipsisVerticalIconSolid as CircleEllipsisVerticalIconSolidSharpDuotone, CircleEllipsisVerticalIconThin as CircleEllipsisVerticalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleEllipsisVerticalIconLightClassic,
    "regular": CircleEllipsisVerticalIconRegularClassic,
    "solid": CircleEllipsisVerticalIconSolidClassic,
    "thin": CircleEllipsisVerticalIconThinClassic,
  },
  "duotone": {
    "default": CircleEllipsisVerticalIconDefaultDuotone,
    "light": CircleEllipsisVerticalIconLightDuotone,
    "regular": CircleEllipsisVerticalIconRegularDuotone,
    "thin": CircleEllipsisVerticalIconThinDuotone,
  },
  "sharp": {
    "light": CircleEllipsisVerticalIconLightSharp,
    "regular": CircleEllipsisVerticalIconRegularSharp,
    "solid": CircleEllipsisVerticalIconSolidSharp,
    "thin": CircleEllipsisVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleEllipsisVerticalIconLightSharpDuotone,
    "regular": CircleEllipsisVerticalIconRegularSharpDuotone,
    "solid": CircleEllipsisVerticalIconSolidSharpDuotone,
    "thin": CircleEllipsisVerticalIconThinSharpDuotone,
  },
};

export const CircleEllipsisVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
