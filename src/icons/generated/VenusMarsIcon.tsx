import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VenusMarsIconLight as VenusMarsIconLightClassic, VenusMarsIconRegular as VenusMarsIconRegularClassic, VenusMarsIconSolid as VenusMarsIconSolidClassic, VenusMarsIconThin as VenusMarsIconThinClassic } from "../static/classic/v.js";
import { VenusMarsIconDefault as VenusMarsIconDefaultDuotone, VenusMarsIconLight as VenusMarsIconLightDuotone, VenusMarsIconRegular as VenusMarsIconRegularDuotone, VenusMarsIconThin as VenusMarsIconThinDuotone } from "../static/duotone/v.js";
import { VenusMarsIconLight as VenusMarsIconLightSharp, VenusMarsIconRegular as VenusMarsIconRegularSharp, VenusMarsIconSolid as VenusMarsIconSolidSharp, VenusMarsIconThin as VenusMarsIconThinSharp } from "../static/sharp/v.js";
import { VenusMarsIconLight as VenusMarsIconLightSharpDuotone, VenusMarsIconRegular as VenusMarsIconRegularSharpDuotone, VenusMarsIconSolid as VenusMarsIconSolidSharpDuotone, VenusMarsIconThin as VenusMarsIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VenusMarsIconLightClassic,
    "regular": VenusMarsIconRegularClassic,
    "solid": VenusMarsIconSolidClassic,
    "thin": VenusMarsIconThinClassic,
  },
  "duotone": {
    "default": VenusMarsIconDefaultDuotone,
    "light": VenusMarsIconLightDuotone,
    "regular": VenusMarsIconRegularDuotone,
    "thin": VenusMarsIconThinDuotone,
  },
  "sharp": {
    "light": VenusMarsIconLightSharp,
    "regular": VenusMarsIconRegularSharp,
    "solid": VenusMarsIconSolidSharp,
    "thin": VenusMarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": VenusMarsIconLightSharpDuotone,
    "regular": VenusMarsIconRegularSharpDuotone,
    "solid": VenusMarsIconSolidSharpDuotone,
    "thin": VenusMarsIconThinSharpDuotone,
  },
};

export const VenusMarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
