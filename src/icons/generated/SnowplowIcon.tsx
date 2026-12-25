import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowplowIconLight as SnowplowIconLightClassic, SnowplowIconRegular as SnowplowIconRegularClassic, SnowplowIconSolid as SnowplowIconSolidClassic, SnowplowIconThin as SnowplowIconThinClassic } from "../static/classic/s.js";
import { SnowplowIconDefault as SnowplowIconDefaultDuotone, SnowplowIconLight as SnowplowIconLightDuotone, SnowplowIconRegular as SnowplowIconRegularDuotone, SnowplowIconThin as SnowplowIconThinDuotone } from "../static/duotone/s.js";
import { SnowplowIconLight as SnowplowIconLightSharp, SnowplowIconRegular as SnowplowIconRegularSharp, SnowplowIconSolid as SnowplowIconSolidSharp, SnowplowIconThin as SnowplowIconThinSharp } from "../static/sharp/s.js";
import { SnowplowIconLight as SnowplowIconLightSharpDuotone, SnowplowIconRegular as SnowplowIconRegularSharpDuotone, SnowplowIconSolid as SnowplowIconSolidSharpDuotone, SnowplowIconThin as SnowplowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowplowIconLightClassic,
    "regular": SnowplowIconRegularClassic,
    "solid": SnowplowIconSolidClassic,
    "thin": SnowplowIconThinClassic,
  },
  "duotone": {
    "default": SnowplowIconDefaultDuotone,
    "light": SnowplowIconLightDuotone,
    "regular": SnowplowIconRegularDuotone,
    "thin": SnowplowIconThinDuotone,
  },
  "sharp": {
    "light": SnowplowIconLightSharp,
    "regular": SnowplowIconRegularSharp,
    "solid": SnowplowIconSolidSharp,
    "thin": SnowplowIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowplowIconLightSharpDuotone,
    "regular": SnowplowIconRegularSharpDuotone,
    "solid": SnowplowIconSolidSharpDuotone,
    "thin": SnowplowIconThinSharpDuotone,
  },
};

export const SnowplowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
