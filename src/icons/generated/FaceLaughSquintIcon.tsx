import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceLaughSquintIconLight as FaceLaughSquintIconLightClassic, FaceLaughSquintIconRegular as FaceLaughSquintIconRegularClassic, FaceLaughSquintIconSolid as FaceLaughSquintIconSolidClassic, FaceLaughSquintIconThin as FaceLaughSquintIconThinClassic } from "../static/classic/f.js";
import { FaceLaughSquintIconDefault as FaceLaughSquintIconDefaultDuotone, FaceLaughSquintIconLight as FaceLaughSquintIconLightDuotone, FaceLaughSquintIconRegular as FaceLaughSquintIconRegularDuotone, FaceLaughSquintIconThin as FaceLaughSquintIconThinDuotone } from "../static/duotone/f.js";
import { FaceLaughSquintIconLight as FaceLaughSquintIconLightSharp, FaceLaughSquintIconRegular as FaceLaughSquintIconRegularSharp, FaceLaughSquintIconSolid as FaceLaughSquintIconSolidSharp, FaceLaughSquintIconThin as FaceLaughSquintIconThinSharp } from "../static/sharp/f.js";
import { FaceLaughSquintIconLight as FaceLaughSquintIconLightSharpDuotone, FaceLaughSquintIconRegular as FaceLaughSquintIconRegularSharpDuotone, FaceLaughSquintIconSolid as FaceLaughSquintIconSolidSharpDuotone, FaceLaughSquintIconThin as FaceLaughSquintIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceLaughSquintIconLightClassic,
    "regular": FaceLaughSquintIconRegularClassic,
    "solid": FaceLaughSquintIconSolidClassic,
    "thin": FaceLaughSquintIconThinClassic,
  },
  "duotone": {
    "default": FaceLaughSquintIconDefaultDuotone,
    "light": FaceLaughSquintIconLightDuotone,
    "regular": FaceLaughSquintIconRegularDuotone,
    "thin": FaceLaughSquintIconThinDuotone,
  },
  "sharp": {
    "light": FaceLaughSquintIconLightSharp,
    "regular": FaceLaughSquintIconRegularSharp,
    "solid": FaceLaughSquintIconSolidSharp,
    "thin": FaceLaughSquintIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceLaughSquintIconLightSharpDuotone,
    "regular": FaceLaughSquintIconRegularSharpDuotone,
    "solid": FaceLaughSquintIconSolidSharpDuotone,
    "thin": FaceLaughSquintIconThinSharpDuotone,
  },
};

export const FaceLaughSquintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
