import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { XRayIconLight as XRayIconLightClassic, XRayIconRegular as XRayIconRegularClassic, XRayIconSolid as XRayIconSolidClassic, XRayIconThin as XRayIconThinClassic } from "../static/classic/x.js";
import { XRayIconDefault as XRayIconDefaultDuotone, XRayIconLight as XRayIconLightDuotone, XRayIconRegular as XRayIconRegularDuotone, XRayIconThin as XRayIconThinDuotone } from "../static/duotone/x.js";
import { XRayIconLight as XRayIconLightSharp, XRayIconRegular as XRayIconRegularSharp, XRayIconSolid as XRayIconSolidSharp, XRayIconThin as XRayIconThinSharp } from "../static/sharp/x.js";
import { XRayIconLight as XRayIconLightSharpDuotone, XRayIconRegular as XRayIconRegularSharpDuotone, XRayIconSolid as XRayIconSolidSharpDuotone, XRayIconThin as XRayIconThinSharpDuotone } from "../static/sharp-duotone/x.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": XRayIconLightClassic,
    "regular": XRayIconRegularClassic,
    "solid": XRayIconSolidClassic,
    "thin": XRayIconThinClassic,
  },
  "duotone": {
    "default": XRayIconDefaultDuotone,
    "light": XRayIconLightDuotone,
    "regular": XRayIconRegularDuotone,
    "thin": XRayIconThinDuotone,
  },
  "sharp": {
    "light": XRayIconLightSharp,
    "regular": XRayIconRegularSharp,
    "solid": XRayIconSolidSharp,
    "thin": XRayIconThinSharp,
  },
  "sharp-duotone": {
    "light": XRayIconLightSharpDuotone,
    "regular": XRayIconRegularSharpDuotone,
    "solid": XRayIconSolidSharpDuotone,
    "thin": XRayIconThinSharpDuotone,
  },
};

export const XRayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
