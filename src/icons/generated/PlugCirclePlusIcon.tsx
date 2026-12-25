import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCirclePlusIconLight as PlugCirclePlusIconLightClassic, PlugCirclePlusIconRegular as PlugCirclePlusIconRegularClassic, PlugCirclePlusIconSolid as PlugCirclePlusIconSolidClassic, PlugCirclePlusIconThin as PlugCirclePlusIconThinClassic } from "../static/classic/p.js";
import { PlugCirclePlusIconDefault as PlugCirclePlusIconDefaultDuotone, PlugCirclePlusIconLight as PlugCirclePlusIconLightDuotone, PlugCirclePlusIconRegular as PlugCirclePlusIconRegularDuotone, PlugCirclePlusIconThin as PlugCirclePlusIconThinDuotone } from "../static/duotone/p.js";
import { PlugCirclePlusIconLight as PlugCirclePlusIconLightSharp, PlugCirclePlusIconRegular as PlugCirclePlusIconRegularSharp, PlugCirclePlusIconSolid as PlugCirclePlusIconSolidSharp, PlugCirclePlusIconThin as PlugCirclePlusIconThinSharp } from "../static/sharp/p.js";
import { PlugCirclePlusIconLight as PlugCirclePlusIconLightSharpDuotone, PlugCirclePlusIconRegular as PlugCirclePlusIconRegularSharpDuotone, PlugCirclePlusIconSolid as PlugCirclePlusIconSolidSharpDuotone, PlugCirclePlusIconThin as PlugCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCirclePlusIconLightClassic,
    "regular": PlugCirclePlusIconRegularClassic,
    "solid": PlugCirclePlusIconSolidClassic,
    "thin": PlugCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": PlugCirclePlusIconDefaultDuotone,
    "light": PlugCirclePlusIconLightDuotone,
    "regular": PlugCirclePlusIconRegularDuotone,
    "thin": PlugCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": PlugCirclePlusIconLightSharp,
    "regular": PlugCirclePlusIconRegularSharp,
    "solid": PlugCirclePlusIconSolidSharp,
    "thin": PlugCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCirclePlusIconLightSharpDuotone,
    "regular": PlugCirclePlusIconRegularSharpDuotone,
    "solid": PlugCirclePlusIconSolidSharpDuotone,
    "thin": PlugCirclePlusIconThinSharpDuotone,
  },
};

export const PlugCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
