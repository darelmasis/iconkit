import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SnowBlowingIconLight as SnowBlowingIconLightClassic, SnowBlowingIconRegular as SnowBlowingIconRegularClassic, SnowBlowingIconSolid as SnowBlowingIconSolidClassic, SnowBlowingIconThin as SnowBlowingIconThinClassic } from "../static/classic/s.js";
import { SnowBlowingIconDefault as SnowBlowingIconDefaultDuotone, SnowBlowingIconLight as SnowBlowingIconLightDuotone, SnowBlowingIconRegular as SnowBlowingIconRegularDuotone, SnowBlowingIconThin as SnowBlowingIconThinDuotone } from "../static/duotone/s.js";
import { SnowBlowingIconLight as SnowBlowingIconLightSharp, SnowBlowingIconRegular as SnowBlowingIconRegularSharp, SnowBlowingIconSolid as SnowBlowingIconSolidSharp, SnowBlowingIconThin as SnowBlowingIconThinSharp } from "../static/sharp/s.js";
import { SnowBlowingIconLight as SnowBlowingIconLightSharpDuotone, SnowBlowingIconRegular as SnowBlowingIconRegularSharpDuotone, SnowBlowingIconSolid as SnowBlowingIconSolidSharpDuotone, SnowBlowingIconThin as SnowBlowingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SnowBlowingIconLightClassic,
    "regular": SnowBlowingIconRegularClassic,
    "solid": SnowBlowingIconSolidClassic,
    "thin": SnowBlowingIconThinClassic,
  },
  "duotone": {
    "default": SnowBlowingIconDefaultDuotone,
    "light": SnowBlowingIconLightDuotone,
    "regular": SnowBlowingIconRegularDuotone,
    "thin": SnowBlowingIconThinDuotone,
  },
  "sharp": {
    "light": SnowBlowingIconLightSharp,
    "regular": SnowBlowingIconRegularSharp,
    "solid": SnowBlowingIconSolidSharp,
    "thin": SnowBlowingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SnowBlowingIconLightSharpDuotone,
    "regular": SnowBlowingIconRegularSharpDuotone,
    "solid": SnowBlowingIconSolidSharpDuotone,
    "thin": SnowBlowingIconThinSharpDuotone,
  },
};

export const SnowBlowingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
