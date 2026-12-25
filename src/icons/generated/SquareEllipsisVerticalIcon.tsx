import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareEllipsisVerticalIconLight as SquareEllipsisVerticalIconLightClassic, SquareEllipsisVerticalIconRegular as SquareEllipsisVerticalIconRegularClassic, SquareEllipsisVerticalIconSolid as SquareEllipsisVerticalIconSolidClassic, SquareEllipsisVerticalIconThin as SquareEllipsisVerticalIconThinClassic } from "../static/classic/s.js";
import { SquareEllipsisVerticalIconDefault as SquareEllipsisVerticalIconDefaultDuotone, SquareEllipsisVerticalIconLight as SquareEllipsisVerticalIconLightDuotone, SquareEllipsisVerticalIconRegular as SquareEllipsisVerticalIconRegularDuotone, SquareEllipsisVerticalIconThin as SquareEllipsisVerticalIconThinDuotone } from "../static/duotone/s.js";
import { SquareEllipsisVerticalIconLight as SquareEllipsisVerticalIconLightSharp, SquareEllipsisVerticalIconRegular as SquareEllipsisVerticalIconRegularSharp, SquareEllipsisVerticalIconSolid as SquareEllipsisVerticalIconSolidSharp, SquareEllipsisVerticalIconThin as SquareEllipsisVerticalIconThinSharp } from "../static/sharp/s.js";
import { SquareEllipsisVerticalIconLight as SquareEllipsisVerticalIconLightSharpDuotone, SquareEllipsisVerticalIconRegular as SquareEllipsisVerticalIconRegularSharpDuotone, SquareEllipsisVerticalIconSolid as SquareEllipsisVerticalIconSolidSharpDuotone, SquareEllipsisVerticalIconThin as SquareEllipsisVerticalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareEllipsisVerticalIconLightClassic,
    "regular": SquareEllipsisVerticalIconRegularClassic,
    "solid": SquareEllipsisVerticalIconSolidClassic,
    "thin": SquareEllipsisVerticalIconThinClassic,
  },
  "duotone": {
    "default": SquareEllipsisVerticalIconDefaultDuotone,
    "light": SquareEllipsisVerticalIconLightDuotone,
    "regular": SquareEllipsisVerticalIconRegularDuotone,
    "thin": SquareEllipsisVerticalIconThinDuotone,
  },
  "sharp": {
    "light": SquareEllipsisVerticalIconLightSharp,
    "regular": SquareEllipsisVerticalIconRegularSharp,
    "solid": SquareEllipsisVerticalIconSolidSharp,
    "thin": SquareEllipsisVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareEllipsisVerticalIconLightSharpDuotone,
    "regular": SquareEllipsisVerticalIconRegularSharpDuotone,
    "solid": SquareEllipsisVerticalIconSolidSharpDuotone,
    "thin": SquareEllipsisVerticalIconThinSharpDuotone,
  },
};

export const SquareEllipsisVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
