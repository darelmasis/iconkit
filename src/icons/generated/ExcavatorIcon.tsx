import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExcavatorIconLight as ExcavatorIconLightClassic, ExcavatorIconRegular as ExcavatorIconRegularClassic, ExcavatorIconSolid as ExcavatorIconSolidClassic, ExcavatorIconThin as ExcavatorIconThinClassic } from "../static/classic/e.js";
import { ExcavatorIconDefault as ExcavatorIconDefaultDuotone, ExcavatorIconLight as ExcavatorIconLightDuotone, ExcavatorIconRegular as ExcavatorIconRegularDuotone, ExcavatorIconThin as ExcavatorIconThinDuotone } from "../static/duotone/e.js";
import { ExcavatorIconLight as ExcavatorIconLightSharp, ExcavatorIconRegular as ExcavatorIconRegularSharp, ExcavatorIconSolid as ExcavatorIconSolidSharp, ExcavatorIconThin as ExcavatorIconThinSharp } from "../static/sharp/e.js";
import { ExcavatorIconLight as ExcavatorIconLightSharpDuotone, ExcavatorIconRegular as ExcavatorIconRegularSharpDuotone, ExcavatorIconSolid as ExcavatorIconSolidSharpDuotone, ExcavatorIconThin as ExcavatorIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExcavatorIconLightClassic,
    "regular": ExcavatorIconRegularClassic,
    "solid": ExcavatorIconSolidClassic,
    "thin": ExcavatorIconThinClassic,
  },
  "duotone": {
    "default": ExcavatorIconDefaultDuotone,
    "light": ExcavatorIconLightDuotone,
    "regular": ExcavatorIconRegularDuotone,
    "thin": ExcavatorIconThinDuotone,
  },
  "sharp": {
    "light": ExcavatorIconLightSharp,
    "regular": ExcavatorIconRegularSharp,
    "solid": ExcavatorIconSolidSharp,
    "thin": ExcavatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExcavatorIconLightSharpDuotone,
    "regular": ExcavatorIconRegularSharpDuotone,
    "solid": ExcavatorIconSolidSharpDuotone,
    "thin": ExcavatorIconThinSharpDuotone,
  },
};

export const ExcavatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
