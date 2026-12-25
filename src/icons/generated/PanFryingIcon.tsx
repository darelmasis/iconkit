import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PanFryingIconLight as PanFryingIconLightClassic, PanFryingIconRegular as PanFryingIconRegularClassic, PanFryingIconSolid as PanFryingIconSolidClassic, PanFryingIconThin as PanFryingIconThinClassic } from "../static/classic/p.js";
import { PanFryingIconDefault as PanFryingIconDefaultDuotone, PanFryingIconLight as PanFryingIconLightDuotone, PanFryingIconRegular as PanFryingIconRegularDuotone, PanFryingIconThin as PanFryingIconThinDuotone } from "../static/duotone/p.js";
import { PanFryingIconLight as PanFryingIconLightSharp, PanFryingIconRegular as PanFryingIconRegularSharp, PanFryingIconSolid as PanFryingIconSolidSharp, PanFryingIconThin as PanFryingIconThinSharp } from "../static/sharp/p.js";
import { PanFryingIconLight as PanFryingIconLightSharpDuotone, PanFryingIconRegular as PanFryingIconRegularSharpDuotone, PanFryingIconSolid as PanFryingIconSolidSharpDuotone, PanFryingIconThin as PanFryingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PanFryingIconLightClassic,
    "regular": PanFryingIconRegularClassic,
    "solid": PanFryingIconSolidClassic,
    "thin": PanFryingIconThinClassic,
  },
  "duotone": {
    "default": PanFryingIconDefaultDuotone,
    "light": PanFryingIconLightDuotone,
    "regular": PanFryingIconRegularDuotone,
    "thin": PanFryingIconThinDuotone,
  },
  "sharp": {
    "light": PanFryingIconLightSharp,
    "regular": PanFryingIconRegularSharp,
    "solid": PanFryingIconSolidSharp,
    "thin": PanFryingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PanFryingIconLightSharpDuotone,
    "regular": PanFryingIconRegularSharpDuotone,
    "solid": PanFryingIconSolidSharpDuotone,
    "thin": PanFryingIconThinSharpDuotone,
  },
};

export const PanFryingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
