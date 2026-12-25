import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClawMarksIconLight as ClawMarksIconLightClassic, ClawMarksIconRegular as ClawMarksIconRegularClassic, ClawMarksIconSolid as ClawMarksIconSolidClassic, ClawMarksIconThin as ClawMarksIconThinClassic } from "../static/classic/c.js";
import { ClawMarksIconDefault as ClawMarksIconDefaultDuotone, ClawMarksIconLight as ClawMarksIconLightDuotone, ClawMarksIconRegular as ClawMarksIconRegularDuotone, ClawMarksIconThin as ClawMarksIconThinDuotone } from "../static/duotone/c.js";
import { ClawMarksIconLight as ClawMarksIconLightSharp, ClawMarksIconRegular as ClawMarksIconRegularSharp, ClawMarksIconSolid as ClawMarksIconSolidSharp, ClawMarksIconThin as ClawMarksIconThinSharp } from "../static/sharp/c.js";
import { ClawMarksIconLight as ClawMarksIconLightSharpDuotone, ClawMarksIconRegular as ClawMarksIconRegularSharpDuotone, ClawMarksIconSolid as ClawMarksIconSolidSharpDuotone, ClawMarksIconThin as ClawMarksIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClawMarksIconLightClassic,
    "regular": ClawMarksIconRegularClassic,
    "solid": ClawMarksIconSolidClassic,
    "thin": ClawMarksIconThinClassic,
  },
  "duotone": {
    "default": ClawMarksIconDefaultDuotone,
    "light": ClawMarksIconLightDuotone,
    "regular": ClawMarksIconRegularDuotone,
    "thin": ClawMarksIconThinDuotone,
  },
  "sharp": {
    "light": ClawMarksIconLightSharp,
    "regular": ClawMarksIconRegularSharp,
    "solid": ClawMarksIconSolidSharp,
    "thin": ClawMarksIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClawMarksIconLightSharpDuotone,
    "regular": ClawMarksIconRegularSharpDuotone,
    "solid": ClawMarksIconSolidSharpDuotone,
    "thin": ClawMarksIconThinSharpDuotone,
  },
};

export const ClawMarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
