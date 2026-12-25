import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DaggerIconLight as DaggerIconLightClassic, DaggerIconRegular as DaggerIconRegularClassic, DaggerIconSolid as DaggerIconSolidClassic, DaggerIconThin as DaggerIconThinClassic } from "../static/classic/d.js";
import { DaggerIconDefault as DaggerIconDefaultDuotone, DaggerIconLight as DaggerIconLightDuotone, DaggerIconRegular as DaggerIconRegularDuotone, DaggerIconThin as DaggerIconThinDuotone } from "../static/duotone/d.js";
import { DaggerIconLight as DaggerIconLightSharp, DaggerIconRegular as DaggerIconRegularSharp, DaggerIconSolid as DaggerIconSolidSharp, DaggerIconThin as DaggerIconThinSharp } from "../static/sharp/d.js";
import { DaggerIconLight as DaggerIconLightSharpDuotone, DaggerIconRegular as DaggerIconRegularSharpDuotone, DaggerIconSolid as DaggerIconSolidSharpDuotone, DaggerIconThin as DaggerIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DaggerIconLightClassic,
    "regular": DaggerIconRegularClassic,
    "solid": DaggerIconSolidClassic,
    "thin": DaggerIconThinClassic,
  },
  "duotone": {
    "default": DaggerIconDefaultDuotone,
    "light": DaggerIconLightDuotone,
    "regular": DaggerIconRegularDuotone,
    "thin": DaggerIconThinDuotone,
  },
  "sharp": {
    "light": DaggerIconLightSharp,
    "regular": DaggerIconRegularSharp,
    "solid": DaggerIconSolidSharp,
    "thin": DaggerIconThinSharp,
  },
  "sharp-duotone": {
    "light": DaggerIconLightSharpDuotone,
    "regular": DaggerIconRegularSharpDuotone,
    "solid": DaggerIconSolidSharpDuotone,
    "thin": DaggerIconThinSharpDuotone,
  },
};

export const DaggerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
