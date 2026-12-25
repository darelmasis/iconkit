import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCircleBoltIconLight as PlugCircleBoltIconLightClassic, PlugCircleBoltIconRegular as PlugCircleBoltIconRegularClassic, PlugCircleBoltIconSolid as PlugCircleBoltIconSolidClassic, PlugCircleBoltIconThin as PlugCircleBoltIconThinClassic } from "../static/classic/p.js";
import { PlugCircleBoltIconDefault as PlugCircleBoltIconDefaultDuotone, PlugCircleBoltIconLight as PlugCircleBoltIconLightDuotone, PlugCircleBoltIconRegular as PlugCircleBoltIconRegularDuotone, PlugCircleBoltIconThin as PlugCircleBoltIconThinDuotone } from "../static/duotone/p.js";
import { PlugCircleBoltIconLight as PlugCircleBoltIconLightSharp, PlugCircleBoltIconRegular as PlugCircleBoltIconRegularSharp, PlugCircleBoltIconSolid as PlugCircleBoltIconSolidSharp, PlugCircleBoltIconThin as PlugCircleBoltIconThinSharp } from "../static/sharp/p.js";
import { PlugCircleBoltIconLight as PlugCircleBoltIconLightSharpDuotone, PlugCircleBoltIconRegular as PlugCircleBoltIconRegularSharpDuotone, PlugCircleBoltIconSolid as PlugCircleBoltIconSolidSharpDuotone, PlugCircleBoltIconThin as PlugCircleBoltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCircleBoltIconLightClassic,
    "regular": PlugCircleBoltIconRegularClassic,
    "solid": PlugCircleBoltIconSolidClassic,
    "thin": PlugCircleBoltIconThinClassic,
  },
  "duotone": {
    "default": PlugCircleBoltIconDefaultDuotone,
    "light": PlugCircleBoltIconLightDuotone,
    "regular": PlugCircleBoltIconRegularDuotone,
    "thin": PlugCircleBoltIconThinDuotone,
  },
  "sharp": {
    "light": PlugCircleBoltIconLightSharp,
    "regular": PlugCircleBoltIconRegularSharp,
    "solid": PlugCircleBoltIconSolidSharp,
    "thin": PlugCircleBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCircleBoltIconLightSharpDuotone,
    "regular": PlugCircleBoltIconRegularSharpDuotone,
    "solid": PlugCircleBoltIconSolidSharpDuotone,
    "thin": PlugCircleBoltIconThinSharpDuotone,
  },
};

export const PlugCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
