import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HurricaneIconLight as HurricaneIconLightClassic, HurricaneIconRegular as HurricaneIconRegularClassic, HurricaneIconSolid as HurricaneIconSolidClassic, HurricaneIconThin as HurricaneIconThinClassic } from "../static/classic/h.js";
import { HurricaneIconDefault as HurricaneIconDefaultDuotone, HurricaneIconLight as HurricaneIconLightDuotone, HurricaneIconRegular as HurricaneIconRegularDuotone, HurricaneIconThin as HurricaneIconThinDuotone } from "../static/duotone/h.js";
import { HurricaneIconLight as HurricaneIconLightSharp, HurricaneIconRegular as HurricaneIconRegularSharp, HurricaneIconSolid as HurricaneIconSolidSharp, HurricaneIconThin as HurricaneIconThinSharp } from "../static/sharp/h.js";
import { HurricaneIconLight as HurricaneIconLightSharpDuotone, HurricaneIconRegular as HurricaneIconRegularSharpDuotone, HurricaneIconSolid as HurricaneIconSolidSharpDuotone, HurricaneIconThin as HurricaneIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HurricaneIconLightClassic,
    "regular": HurricaneIconRegularClassic,
    "solid": HurricaneIconSolidClassic,
    "thin": HurricaneIconThinClassic,
  },
  "duotone": {
    "default": HurricaneIconDefaultDuotone,
    "light": HurricaneIconLightDuotone,
    "regular": HurricaneIconRegularDuotone,
    "thin": HurricaneIconThinDuotone,
  },
  "sharp": {
    "light": HurricaneIconLightSharp,
    "regular": HurricaneIconRegularSharp,
    "solid": HurricaneIconSolidSharp,
    "thin": HurricaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": HurricaneIconLightSharpDuotone,
    "regular": HurricaneIconRegularSharpDuotone,
    "solid": HurricaneIconSolidSharpDuotone,
    "thin": HurricaneIconThinSharpDuotone,
  },
};

export const HurricaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
