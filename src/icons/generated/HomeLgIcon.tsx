import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HomeLgIconLight as HomeLgIconLightClassic, HomeLgIconRegular as HomeLgIconRegularClassic, HomeLgIconSolid as HomeLgIconSolidClassic, HomeLgIconThin as HomeLgIconThinClassic } from "../static/classic/h.js";
import { HomeLgIconDefault as HomeLgIconDefaultDuotone, HomeLgIconLight as HomeLgIconLightDuotone, HomeLgIconRegular as HomeLgIconRegularDuotone, HomeLgIconThin as HomeLgIconThinDuotone } from "../static/duotone/h.js";
import { HomeLgIconLight as HomeLgIconLightSharp, HomeLgIconRegular as HomeLgIconRegularSharp, HomeLgIconSolid as HomeLgIconSolidSharp, HomeLgIconThin as HomeLgIconThinSharp } from "../static/sharp/h.js";
import { HomeLgIconLight as HomeLgIconLightSharpDuotone, HomeLgIconRegular as HomeLgIconRegularSharpDuotone, HomeLgIconSolid as HomeLgIconSolidSharpDuotone, HomeLgIconThin as HomeLgIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HomeLgIconLightClassic,
    "regular": HomeLgIconRegularClassic,
    "solid": HomeLgIconSolidClassic,
    "thin": HomeLgIconThinClassic,
  },
  "duotone": {
    "default": HomeLgIconDefaultDuotone,
    "light": HomeLgIconLightDuotone,
    "regular": HomeLgIconRegularDuotone,
    "thin": HomeLgIconThinDuotone,
  },
  "sharp": {
    "light": HomeLgIconLightSharp,
    "regular": HomeLgIconRegularSharp,
    "solid": HomeLgIconSolidSharp,
    "thin": HomeLgIconThinSharp,
  },
  "sharp-duotone": {
    "light": HomeLgIconLightSharpDuotone,
    "regular": HomeLgIconRegularSharpDuotone,
    "solid": HomeLgIconSolidSharpDuotone,
    "thin": HomeLgIconThinSharpDuotone,
  },
};

export const HomeLgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
