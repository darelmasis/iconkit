import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HammerIconLight as HammerIconLightClassic, HammerIconRegular as HammerIconRegularClassic, HammerIconSolid as HammerIconSolidClassic, HammerIconThin as HammerIconThinClassic } from "../static/classic/h.js";
import { HammerIconDefault as HammerIconDefaultDuotone, HammerIconLight as HammerIconLightDuotone, HammerIconRegular as HammerIconRegularDuotone, HammerIconThin as HammerIconThinDuotone } from "../static/duotone/h.js";
import { HammerIconLight as HammerIconLightSharp, HammerIconRegular as HammerIconRegularSharp, HammerIconSolid as HammerIconSolidSharp, HammerIconThin as HammerIconThinSharp } from "../static/sharp/h.js";
import { HammerIconLight as HammerIconLightSharpDuotone, HammerIconRegular as HammerIconRegularSharpDuotone, HammerIconSolid as HammerIconSolidSharpDuotone, HammerIconThin as HammerIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HammerIconLightClassic,
    "regular": HammerIconRegularClassic,
    "solid": HammerIconSolidClassic,
    "thin": HammerIconThinClassic,
  },
  "duotone": {
    "default": HammerIconDefaultDuotone,
    "light": HammerIconLightDuotone,
    "regular": HammerIconRegularDuotone,
    "thin": HammerIconThinDuotone,
  },
  "sharp": {
    "light": HammerIconLightSharp,
    "regular": HammerIconRegularSharp,
    "solid": HammerIconSolidSharp,
    "thin": HammerIconThinSharp,
  },
  "sharp-duotone": {
    "light": HammerIconLightSharpDuotone,
    "regular": HammerIconRegularSharpDuotone,
    "solid": HammerIconSolidSharpDuotone,
    "thin": HammerIconThinSharpDuotone,
  },
};

export const HammerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
