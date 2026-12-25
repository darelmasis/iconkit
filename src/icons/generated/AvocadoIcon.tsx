import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AvocadoIconLight as AvocadoIconLightClassic, AvocadoIconRegular as AvocadoIconRegularClassic, AvocadoIconSolid as AvocadoIconSolidClassic, AvocadoIconThin as AvocadoIconThinClassic } from "../static/classic/a.js";
import { AvocadoIconDefault as AvocadoIconDefaultDuotone, AvocadoIconLight as AvocadoIconLightDuotone, AvocadoIconRegular as AvocadoIconRegularDuotone, AvocadoIconThin as AvocadoIconThinDuotone } from "../static/duotone/a.js";
import { AvocadoIconLight as AvocadoIconLightSharp, AvocadoIconRegular as AvocadoIconRegularSharp, AvocadoIconSolid as AvocadoIconSolidSharp, AvocadoIconThin as AvocadoIconThinSharp } from "../static/sharp/a.js";
import { AvocadoIconLight as AvocadoIconLightSharpDuotone, AvocadoIconRegular as AvocadoIconRegularSharpDuotone, AvocadoIconSolid as AvocadoIconSolidSharpDuotone, AvocadoIconThin as AvocadoIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AvocadoIconLightClassic,
    "regular": AvocadoIconRegularClassic,
    "solid": AvocadoIconSolidClassic,
    "thin": AvocadoIconThinClassic,
  },
  "duotone": {
    "default": AvocadoIconDefaultDuotone,
    "light": AvocadoIconLightDuotone,
    "regular": AvocadoIconRegularDuotone,
    "thin": AvocadoIconThinDuotone,
  },
  "sharp": {
    "light": AvocadoIconLightSharp,
    "regular": AvocadoIconRegularSharp,
    "solid": AvocadoIconSolidSharp,
    "thin": AvocadoIconThinSharp,
  },
  "sharp-duotone": {
    "light": AvocadoIconLightSharpDuotone,
    "regular": AvocadoIconRegularSharpDuotone,
    "solid": AvocadoIconSolidSharpDuotone,
    "thin": AvocadoIconThinSharpDuotone,
  },
};

export const AvocadoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
