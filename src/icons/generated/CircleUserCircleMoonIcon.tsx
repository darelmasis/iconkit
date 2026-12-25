import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleUserCircleMoonIconLight as CircleUserCircleMoonIconLightClassic, CircleUserCircleMoonIconRegular as CircleUserCircleMoonIconRegularClassic, CircleUserCircleMoonIconSolid as CircleUserCircleMoonIconSolidClassic, CircleUserCircleMoonIconThin as CircleUserCircleMoonIconThinClassic } from "../static/classic/c.js";
import { CircleUserCircleMoonIconDefault as CircleUserCircleMoonIconDefaultDuotone, CircleUserCircleMoonIconLight as CircleUserCircleMoonIconLightDuotone, CircleUserCircleMoonIconRegular as CircleUserCircleMoonIconRegularDuotone, CircleUserCircleMoonIconThin as CircleUserCircleMoonIconThinDuotone } from "../static/duotone/c.js";
import { CircleUserCircleMoonIconLight as CircleUserCircleMoonIconLightSharp, CircleUserCircleMoonIconRegular as CircleUserCircleMoonIconRegularSharp, CircleUserCircleMoonIconSolid as CircleUserCircleMoonIconSolidSharp, CircleUserCircleMoonIconThin as CircleUserCircleMoonIconThinSharp } from "../static/sharp/c.js";
import { CircleUserCircleMoonIconLight as CircleUserCircleMoonIconLightSharpDuotone, CircleUserCircleMoonIconRegular as CircleUserCircleMoonIconRegularSharpDuotone, CircleUserCircleMoonIconSolid as CircleUserCircleMoonIconSolidSharpDuotone, CircleUserCircleMoonIconThin as CircleUserCircleMoonIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleUserCircleMoonIconLightClassic,
    "regular": CircleUserCircleMoonIconRegularClassic,
    "solid": CircleUserCircleMoonIconSolidClassic,
    "thin": CircleUserCircleMoonIconThinClassic,
  },
  "duotone": {
    "default": CircleUserCircleMoonIconDefaultDuotone,
    "light": CircleUserCircleMoonIconLightDuotone,
    "regular": CircleUserCircleMoonIconRegularDuotone,
    "thin": CircleUserCircleMoonIconThinDuotone,
  },
  "sharp": {
    "light": CircleUserCircleMoonIconLightSharp,
    "regular": CircleUserCircleMoonIconRegularSharp,
    "solid": CircleUserCircleMoonIconSolidSharp,
    "thin": CircleUserCircleMoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleUserCircleMoonIconLightSharpDuotone,
    "regular": CircleUserCircleMoonIconRegularSharpDuotone,
    "solid": CircleUserCircleMoonIconSolidSharpDuotone,
    "thin": CircleUserCircleMoonIconThinSharpDuotone,
  },
};

export const CircleUserCircleMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
