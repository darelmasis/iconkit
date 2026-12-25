import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BrakeWarningIconLight as BrakeWarningIconLightClassic, BrakeWarningIconRegular as BrakeWarningIconRegularClassic, BrakeWarningIconSolid as BrakeWarningIconSolidClassic, BrakeWarningIconThin as BrakeWarningIconThinClassic } from "../static/classic/b.js";
import { BrakeWarningIconDefault as BrakeWarningIconDefaultDuotone, BrakeWarningIconLight as BrakeWarningIconLightDuotone, BrakeWarningIconRegular as BrakeWarningIconRegularDuotone, BrakeWarningIconThin as BrakeWarningIconThinDuotone } from "../static/duotone/b.js";
import { BrakeWarningIconLight as BrakeWarningIconLightSharp, BrakeWarningIconRegular as BrakeWarningIconRegularSharp, BrakeWarningIconSolid as BrakeWarningIconSolidSharp, BrakeWarningIconThin as BrakeWarningIconThinSharp } from "../static/sharp/b.js";
import { BrakeWarningIconLight as BrakeWarningIconLightSharpDuotone, BrakeWarningIconRegular as BrakeWarningIconRegularSharpDuotone, BrakeWarningIconSolid as BrakeWarningIconSolidSharpDuotone, BrakeWarningIconThin as BrakeWarningIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BrakeWarningIconLightClassic,
    "regular": BrakeWarningIconRegularClassic,
    "solid": BrakeWarningIconSolidClassic,
    "thin": BrakeWarningIconThinClassic,
  },
  "duotone": {
    "default": BrakeWarningIconDefaultDuotone,
    "light": BrakeWarningIconLightDuotone,
    "regular": BrakeWarningIconRegularDuotone,
    "thin": BrakeWarningIconThinDuotone,
  },
  "sharp": {
    "light": BrakeWarningIconLightSharp,
    "regular": BrakeWarningIconRegularSharp,
    "solid": BrakeWarningIconSolidSharp,
    "thin": BrakeWarningIconThinSharp,
  },
  "sharp-duotone": {
    "light": BrakeWarningIconLightSharpDuotone,
    "regular": BrakeWarningIconRegularSharpDuotone,
    "solid": BrakeWarningIconSolidSharpDuotone,
    "thin": BrakeWarningIconThinSharpDuotone,
  },
};

export const BrakeWarningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
