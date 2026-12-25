import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EllipsisStrokeVerticalIconLight as EllipsisStrokeVerticalIconLightClassic, EllipsisStrokeVerticalIconRegular as EllipsisStrokeVerticalIconRegularClassic, EllipsisStrokeVerticalIconSolid as EllipsisStrokeVerticalIconSolidClassic, EllipsisStrokeVerticalIconThin as EllipsisStrokeVerticalIconThinClassic } from "../static/classic/e.js";
import { EllipsisStrokeVerticalIconDefault as EllipsisStrokeVerticalIconDefaultDuotone, EllipsisStrokeVerticalIconLight as EllipsisStrokeVerticalIconLightDuotone, EllipsisStrokeVerticalIconRegular as EllipsisStrokeVerticalIconRegularDuotone, EllipsisStrokeVerticalIconThin as EllipsisStrokeVerticalIconThinDuotone } from "../static/duotone/e.js";
import { EllipsisStrokeVerticalIconLight as EllipsisStrokeVerticalIconLightSharp, EllipsisStrokeVerticalIconRegular as EllipsisStrokeVerticalIconRegularSharp, EllipsisStrokeVerticalIconSolid as EllipsisStrokeVerticalIconSolidSharp, EllipsisStrokeVerticalIconThin as EllipsisStrokeVerticalIconThinSharp } from "../static/sharp/e.js";
import { EllipsisStrokeVerticalIconLight as EllipsisStrokeVerticalIconLightSharpDuotone, EllipsisStrokeVerticalIconRegular as EllipsisStrokeVerticalIconRegularSharpDuotone, EllipsisStrokeVerticalIconSolid as EllipsisStrokeVerticalIconSolidSharpDuotone, EllipsisStrokeVerticalIconThin as EllipsisStrokeVerticalIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EllipsisStrokeVerticalIconLightClassic,
    "regular": EllipsisStrokeVerticalIconRegularClassic,
    "solid": EllipsisStrokeVerticalIconSolidClassic,
    "thin": EllipsisStrokeVerticalIconThinClassic,
  },
  "duotone": {
    "default": EllipsisStrokeVerticalIconDefaultDuotone,
    "light": EllipsisStrokeVerticalIconLightDuotone,
    "regular": EllipsisStrokeVerticalIconRegularDuotone,
    "thin": EllipsisStrokeVerticalIconThinDuotone,
  },
  "sharp": {
    "light": EllipsisStrokeVerticalIconLightSharp,
    "regular": EllipsisStrokeVerticalIconRegularSharp,
    "solid": EllipsisStrokeVerticalIconSolidSharp,
    "thin": EllipsisStrokeVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": EllipsisStrokeVerticalIconLightSharpDuotone,
    "regular": EllipsisStrokeVerticalIconRegularSharpDuotone,
    "solid": EllipsisStrokeVerticalIconSolidSharpDuotone,
    "thin": EllipsisStrokeVerticalIconThinSharpDuotone,
  },
};

export const EllipsisStrokeVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
