import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HelmetUnIconLight as HelmetUnIconLightClassic, HelmetUnIconRegular as HelmetUnIconRegularClassic, HelmetUnIconSolid as HelmetUnIconSolidClassic, HelmetUnIconThin as HelmetUnIconThinClassic } from "../static/classic/h.js";
import { HelmetUnIconDefault as HelmetUnIconDefaultDuotone, HelmetUnIconLight as HelmetUnIconLightDuotone, HelmetUnIconRegular as HelmetUnIconRegularDuotone, HelmetUnIconThin as HelmetUnIconThinDuotone } from "../static/duotone/h.js";
import { HelmetUnIconLight as HelmetUnIconLightSharp, HelmetUnIconRegular as HelmetUnIconRegularSharp, HelmetUnIconSolid as HelmetUnIconSolidSharp, HelmetUnIconThin as HelmetUnIconThinSharp } from "../static/sharp/h.js";
import { HelmetUnIconLight as HelmetUnIconLightSharpDuotone, HelmetUnIconRegular as HelmetUnIconRegularSharpDuotone, HelmetUnIconSolid as HelmetUnIconSolidSharpDuotone, HelmetUnIconThin as HelmetUnIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HelmetUnIconLightClassic,
    "regular": HelmetUnIconRegularClassic,
    "solid": HelmetUnIconSolidClassic,
    "thin": HelmetUnIconThinClassic,
  },
  "duotone": {
    "default": HelmetUnIconDefaultDuotone,
    "light": HelmetUnIconLightDuotone,
    "regular": HelmetUnIconRegularDuotone,
    "thin": HelmetUnIconThinDuotone,
  },
  "sharp": {
    "light": HelmetUnIconLightSharp,
    "regular": HelmetUnIconRegularSharp,
    "solid": HelmetUnIconSolidSharp,
    "thin": HelmetUnIconThinSharp,
  },
  "sharp-duotone": {
    "light": HelmetUnIconLightSharpDuotone,
    "regular": HelmetUnIconRegularSharpDuotone,
    "solid": HelmetUnIconSolidSharpDuotone,
    "thin": HelmetUnIconThinSharpDuotone,
  },
};

export const HelmetUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
