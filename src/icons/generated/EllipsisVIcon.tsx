import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EllipsisVIconLight as EllipsisVIconLightClassic, EllipsisVIconRegular as EllipsisVIconRegularClassic, EllipsisVIconSolid as EllipsisVIconSolidClassic, EllipsisVIconThin as EllipsisVIconThinClassic } from "../static/classic/e.js";
import { EllipsisVIconDefault as EllipsisVIconDefaultDuotone, EllipsisVIconLight as EllipsisVIconLightDuotone, EllipsisVIconRegular as EllipsisVIconRegularDuotone, EllipsisVIconThin as EllipsisVIconThinDuotone } from "../static/duotone/e.js";
import { EllipsisVIconLight as EllipsisVIconLightSharp, EllipsisVIconRegular as EllipsisVIconRegularSharp, EllipsisVIconSolid as EllipsisVIconSolidSharp, EllipsisVIconThin as EllipsisVIconThinSharp } from "../static/sharp/e.js";
import { EllipsisVIconLight as EllipsisVIconLightSharpDuotone, EllipsisVIconRegular as EllipsisVIconRegularSharpDuotone, EllipsisVIconSolid as EllipsisVIconSolidSharpDuotone, EllipsisVIconThin as EllipsisVIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EllipsisVIconLightClassic,
    "regular": EllipsisVIconRegularClassic,
    "solid": EllipsisVIconSolidClassic,
    "thin": EllipsisVIconThinClassic,
  },
  "duotone": {
    "default": EllipsisVIconDefaultDuotone,
    "light": EllipsisVIconLightDuotone,
    "regular": EllipsisVIconRegularDuotone,
    "thin": EllipsisVIconThinDuotone,
  },
  "sharp": {
    "light": EllipsisVIconLightSharp,
    "regular": EllipsisVIconRegularSharp,
    "solid": EllipsisVIconSolidSharp,
    "thin": EllipsisVIconThinSharp,
  },
  "sharp-duotone": {
    "light": EllipsisVIconLightSharpDuotone,
    "regular": EllipsisVIconRegularSharpDuotone,
    "solid": EllipsisVIconSolidSharpDuotone,
    "thin": EllipsisVIconThinSharpDuotone,
  },
};

export const EllipsisVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
