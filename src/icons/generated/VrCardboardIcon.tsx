import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VrCardboardIconLight as VrCardboardIconLightClassic, VrCardboardIconRegular as VrCardboardIconRegularClassic, VrCardboardIconSolid as VrCardboardIconSolidClassic, VrCardboardIconThin as VrCardboardIconThinClassic } from "../static/classic/v.js";
import { VrCardboardIconDefault as VrCardboardIconDefaultDuotone, VrCardboardIconLight as VrCardboardIconLightDuotone, VrCardboardIconRegular as VrCardboardIconRegularDuotone, VrCardboardIconThin as VrCardboardIconThinDuotone } from "../static/duotone/v.js";
import { VrCardboardIconLight as VrCardboardIconLightSharp, VrCardboardIconRegular as VrCardboardIconRegularSharp, VrCardboardIconSolid as VrCardboardIconSolidSharp, VrCardboardIconThin as VrCardboardIconThinSharp } from "../static/sharp/v.js";
import { VrCardboardIconLight as VrCardboardIconLightSharpDuotone, VrCardboardIconRegular as VrCardboardIconRegularSharpDuotone, VrCardboardIconSolid as VrCardboardIconSolidSharpDuotone, VrCardboardIconThin as VrCardboardIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VrCardboardIconLightClassic,
    "regular": VrCardboardIconRegularClassic,
    "solid": VrCardboardIconSolidClassic,
    "thin": VrCardboardIconThinClassic,
  },
  "duotone": {
    "default": VrCardboardIconDefaultDuotone,
    "light": VrCardboardIconLightDuotone,
    "regular": VrCardboardIconRegularDuotone,
    "thin": VrCardboardIconThinDuotone,
  },
  "sharp": {
    "light": VrCardboardIconLightSharp,
    "regular": VrCardboardIconRegularSharp,
    "solid": VrCardboardIconSolidSharp,
    "thin": VrCardboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": VrCardboardIconLightSharpDuotone,
    "regular": VrCardboardIconRegularSharpDuotone,
    "solid": VrCardboardIconSolidSharpDuotone,
    "thin": VrCardboardIconThinSharpDuotone,
  },
};

export const VrCardboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
