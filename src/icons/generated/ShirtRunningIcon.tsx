import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShirtRunningIconLight as ShirtRunningIconLightClassic, ShirtRunningIconRegular as ShirtRunningIconRegularClassic, ShirtRunningIconSolid as ShirtRunningIconSolidClassic, ShirtRunningIconThin as ShirtRunningIconThinClassic } from "../static/classic/s.js";
import { ShirtRunningIconDefault as ShirtRunningIconDefaultDuotone, ShirtRunningIconLight as ShirtRunningIconLightDuotone, ShirtRunningIconRegular as ShirtRunningIconRegularDuotone, ShirtRunningIconThin as ShirtRunningIconThinDuotone } from "../static/duotone/s.js";
import { ShirtRunningIconLight as ShirtRunningIconLightSharp, ShirtRunningIconRegular as ShirtRunningIconRegularSharp, ShirtRunningIconSolid as ShirtRunningIconSolidSharp, ShirtRunningIconThin as ShirtRunningIconThinSharp } from "../static/sharp/s.js";
import { ShirtRunningIconLight as ShirtRunningIconLightSharpDuotone, ShirtRunningIconRegular as ShirtRunningIconRegularSharpDuotone, ShirtRunningIconSolid as ShirtRunningIconSolidSharpDuotone, ShirtRunningIconThin as ShirtRunningIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShirtRunningIconLightClassic,
    "regular": ShirtRunningIconRegularClassic,
    "solid": ShirtRunningIconSolidClassic,
    "thin": ShirtRunningIconThinClassic,
  },
  "duotone": {
    "default": ShirtRunningIconDefaultDuotone,
    "light": ShirtRunningIconLightDuotone,
    "regular": ShirtRunningIconRegularDuotone,
    "thin": ShirtRunningIconThinDuotone,
  },
  "sharp": {
    "light": ShirtRunningIconLightSharp,
    "regular": ShirtRunningIconRegularSharp,
    "solid": ShirtRunningIconSolidSharp,
    "thin": ShirtRunningIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShirtRunningIconLightSharpDuotone,
    "regular": ShirtRunningIconRegularSharpDuotone,
    "solid": ShirtRunningIconSolidSharpDuotone,
    "thin": ShirtRunningIconThinSharpDuotone,
  },
};

export const ShirtRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
