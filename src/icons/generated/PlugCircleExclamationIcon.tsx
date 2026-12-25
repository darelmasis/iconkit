import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugCircleExclamationIconLight as PlugCircleExclamationIconLightClassic, PlugCircleExclamationIconRegular as PlugCircleExclamationIconRegularClassic, PlugCircleExclamationIconSolid as PlugCircleExclamationIconSolidClassic, PlugCircleExclamationIconThin as PlugCircleExclamationIconThinClassic } from "../static/classic/p.js";
import { PlugCircleExclamationIconDefault as PlugCircleExclamationIconDefaultDuotone, PlugCircleExclamationIconLight as PlugCircleExclamationIconLightDuotone, PlugCircleExclamationIconRegular as PlugCircleExclamationIconRegularDuotone, PlugCircleExclamationIconThin as PlugCircleExclamationIconThinDuotone } from "../static/duotone/p.js";
import { PlugCircleExclamationIconLight as PlugCircleExclamationIconLightSharp, PlugCircleExclamationIconRegular as PlugCircleExclamationIconRegularSharp, PlugCircleExclamationIconSolid as PlugCircleExclamationIconSolidSharp, PlugCircleExclamationIconThin as PlugCircleExclamationIconThinSharp } from "../static/sharp/p.js";
import { PlugCircleExclamationIconLight as PlugCircleExclamationIconLightSharpDuotone, PlugCircleExclamationIconRegular as PlugCircleExclamationIconRegularSharpDuotone, PlugCircleExclamationIconSolid as PlugCircleExclamationIconSolidSharpDuotone, PlugCircleExclamationIconThin as PlugCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugCircleExclamationIconLightClassic,
    "regular": PlugCircleExclamationIconRegularClassic,
    "solid": PlugCircleExclamationIconSolidClassic,
    "thin": PlugCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": PlugCircleExclamationIconDefaultDuotone,
    "light": PlugCircleExclamationIconLightDuotone,
    "regular": PlugCircleExclamationIconRegularDuotone,
    "thin": PlugCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": PlugCircleExclamationIconLightSharp,
    "regular": PlugCircleExclamationIconRegularSharp,
    "solid": PlugCircleExclamationIconSolidSharp,
    "thin": PlugCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugCircleExclamationIconLightSharpDuotone,
    "regular": PlugCircleExclamationIconRegularSharpDuotone,
    "solid": PlugCircleExclamationIconSolidSharpDuotone,
    "thin": PlugCircleExclamationIconThinSharpDuotone,
  },
};

export const PlugCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
