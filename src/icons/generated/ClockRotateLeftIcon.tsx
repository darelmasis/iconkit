import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClockRotateLeftIconLight as ClockRotateLeftIconLightClassic, ClockRotateLeftIconRegular as ClockRotateLeftIconRegularClassic, ClockRotateLeftIconSolid as ClockRotateLeftIconSolidClassic, ClockRotateLeftIconThin as ClockRotateLeftIconThinClassic } from "../static/classic/c.js";
import { ClockRotateLeftIconDefault as ClockRotateLeftIconDefaultDuotone, ClockRotateLeftIconLight as ClockRotateLeftIconLightDuotone, ClockRotateLeftIconRegular as ClockRotateLeftIconRegularDuotone, ClockRotateLeftIconThin as ClockRotateLeftIconThinDuotone } from "../static/duotone/c.js";
import { ClockRotateLeftIconLight as ClockRotateLeftIconLightSharp, ClockRotateLeftIconRegular as ClockRotateLeftIconRegularSharp, ClockRotateLeftIconSolid as ClockRotateLeftIconSolidSharp, ClockRotateLeftIconThin as ClockRotateLeftIconThinSharp } from "../static/sharp/c.js";
import { ClockRotateLeftIconLight as ClockRotateLeftIconLightSharpDuotone, ClockRotateLeftIconRegular as ClockRotateLeftIconRegularSharpDuotone, ClockRotateLeftIconSolid as ClockRotateLeftIconSolidSharpDuotone, ClockRotateLeftIconThin as ClockRotateLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClockRotateLeftIconLightClassic,
    "regular": ClockRotateLeftIconRegularClassic,
    "solid": ClockRotateLeftIconSolidClassic,
    "thin": ClockRotateLeftIconThinClassic,
  },
  "duotone": {
    "default": ClockRotateLeftIconDefaultDuotone,
    "light": ClockRotateLeftIconLightDuotone,
    "regular": ClockRotateLeftIconRegularDuotone,
    "thin": ClockRotateLeftIconThinDuotone,
  },
  "sharp": {
    "light": ClockRotateLeftIconLightSharp,
    "regular": ClockRotateLeftIconRegularSharp,
    "solid": ClockRotateLeftIconSolidSharp,
    "thin": ClockRotateLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClockRotateLeftIconLightSharpDuotone,
    "regular": ClockRotateLeftIconRegularSharpDuotone,
    "solid": ClockRotateLeftIconSolidSharpDuotone,
    "thin": ClockRotateLeftIconThinSharpDuotone,
  },
};

export const ClockRotateLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
