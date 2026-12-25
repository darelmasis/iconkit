import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlugIconLight as PlugIconLightClassic, PlugIconRegular as PlugIconRegularClassic, PlugIconSolid as PlugIconSolidClassic, PlugIconThin as PlugIconThinClassic } from "../static/classic/p.js";
import { PlugIconDefault as PlugIconDefaultDuotone, PlugIconLight as PlugIconLightDuotone, PlugIconRegular as PlugIconRegularDuotone, PlugIconThin as PlugIconThinDuotone } from "../static/duotone/p.js";
import { PlugIconLight as PlugIconLightSharp, PlugIconRegular as PlugIconRegularSharp, PlugIconSolid as PlugIconSolidSharp, PlugIconThin as PlugIconThinSharp } from "../static/sharp/p.js";
import { PlugIconLight as PlugIconLightSharpDuotone, PlugIconRegular as PlugIconRegularSharpDuotone, PlugIconSolid as PlugIconSolidSharpDuotone, PlugIconThin as PlugIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlugIconLightClassic,
    "regular": PlugIconRegularClassic,
    "solid": PlugIconSolidClassic,
    "thin": PlugIconThinClassic,
  },
  "duotone": {
    "default": PlugIconDefaultDuotone,
    "light": PlugIconLightDuotone,
    "regular": PlugIconRegularDuotone,
    "thin": PlugIconThinDuotone,
  },
  "sharp": {
    "light": PlugIconLightSharp,
    "regular": PlugIconRegularSharp,
    "solid": PlugIconSolidSharp,
    "thin": PlugIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlugIconLightSharpDuotone,
    "regular": PlugIconRegularSharpDuotone,
    "solid": PlugIconSolidSharpDuotone,
    "thin": PlugIconThinSharpDuotone,
  },
};

export const PlugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
