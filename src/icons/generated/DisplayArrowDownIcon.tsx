import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DisplayArrowDownIconLight as DisplayArrowDownIconLightClassic, DisplayArrowDownIconRegular as DisplayArrowDownIconRegularClassic, DisplayArrowDownIconSolid as DisplayArrowDownIconSolidClassic, DisplayArrowDownIconThin as DisplayArrowDownIconThinClassic } from "../static/classic/d.js";
import { DisplayArrowDownIconDefault as DisplayArrowDownIconDefaultDuotone, DisplayArrowDownIconLight as DisplayArrowDownIconLightDuotone, DisplayArrowDownIconRegular as DisplayArrowDownIconRegularDuotone, DisplayArrowDownIconThin as DisplayArrowDownIconThinDuotone } from "../static/duotone/d.js";
import { DisplayArrowDownIconLight as DisplayArrowDownIconLightSharp, DisplayArrowDownIconRegular as DisplayArrowDownIconRegularSharp, DisplayArrowDownIconSolid as DisplayArrowDownIconSolidSharp, DisplayArrowDownIconThin as DisplayArrowDownIconThinSharp } from "../static/sharp/d.js";
import { DisplayArrowDownIconLight as DisplayArrowDownIconLightSharpDuotone, DisplayArrowDownIconRegular as DisplayArrowDownIconRegularSharpDuotone, DisplayArrowDownIconSolid as DisplayArrowDownIconSolidSharpDuotone, DisplayArrowDownIconThin as DisplayArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DisplayArrowDownIconLightClassic,
    "regular": DisplayArrowDownIconRegularClassic,
    "solid": DisplayArrowDownIconSolidClassic,
    "thin": DisplayArrowDownIconThinClassic,
  },
  "duotone": {
    "default": DisplayArrowDownIconDefaultDuotone,
    "light": DisplayArrowDownIconLightDuotone,
    "regular": DisplayArrowDownIconRegularDuotone,
    "thin": DisplayArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": DisplayArrowDownIconLightSharp,
    "regular": DisplayArrowDownIconRegularSharp,
    "solid": DisplayArrowDownIconSolidSharp,
    "thin": DisplayArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": DisplayArrowDownIconLightSharpDuotone,
    "regular": DisplayArrowDownIconRegularSharpDuotone,
    "solid": DisplayArrowDownIconSolidSharpDuotone,
    "thin": DisplayArrowDownIconThinSharpDuotone,
  },
};

export const DisplayArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
