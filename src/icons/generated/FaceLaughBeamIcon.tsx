import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceLaughBeamIconLight as FaceLaughBeamIconLightClassic, FaceLaughBeamIconRegular as FaceLaughBeamIconRegularClassic, FaceLaughBeamIconSolid as FaceLaughBeamIconSolidClassic, FaceLaughBeamIconThin as FaceLaughBeamIconThinClassic } from "../static/classic/f.js";
import { FaceLaughBeamIconDefault as FaceLaughBeamIconDefaultDuotone, FaceLaughBeamIconLight as FaceLaughBeamIconLightDuotone, FaceLaughBeamIconRegular as FaceLaughBeamIconRegularDuotone, FaceLaughBeamIconThin as FaceLaughBeamIconThinDuotone } from "../static/duotone/f.js";
import { FaceLaughBeamIconLight as FaceLaughBeamIconLightSharp, FaceLaughBeamIconRegular as FaceLaughBeamIconRegularSharp, FaceLaughBeamIconSolid as FaceLaughBeamIconSolidSharp, FaceLaughBeamIconThin as FaceLaughBeamIconThinSharp } from "../static/sharp/f.js";
import { FaceLaughBeamIconLight as FaceLaughBeamIconLightSharpDuotone, FaceLaughBeamIconRegular as FaceLaughBeamIconRegularSharpDuotone, FaceLaughBeamIconSolid as FaceLaughBeamIconSolidSharpDuotone, FaceLaughBeamIconThin as FaceLaughBeamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceLaughBeamIconLightClassic,
    "regular": FaceLaughBeamIconRegularClassic,
    "solid": FaceLaughBeamIconSolidClassic,
    "thin": FaceLaughBeamIconThinClassic,
  },
  "duotone": {
    "default": FaceLaughBeamIconDefaultDuotone,
    "light": FaceLaughBeamIconLightDuotone,
    "regular": FaceLaughBeamIconRegularDuotone,
    "thin": FaceLaughBeamIconThinDuotone,
  },
  "sharp": {
    "light": FaceLaughBeamIconLightSharp,
    "regular": FaceLaughBeamIconRegularSharp,
    "solid": FaceLaughBeamIconSolidSharp,
    "thin": FaceLaughBeamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceLaughBeamIconLightSharpDuotone,
    "regular": FaceLaughBeamIconRegularSharpDuotone,
    "solid": FaceLaughBeamIconSolidSharpDuotone,
    "thin": FaceLaughBeamIconThinSharpDuotone,
  },
};

export const FaceLaughBeamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
