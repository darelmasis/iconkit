import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSadCryIconLight as FaceSadCryIconLightClassic, FaceSadCryIconRegular as FaceSadCryIconRegularClassic, FaceSadCryIconSolid as FaceSadCryIconSolidClassic, FaceSadCryIconThin as FaceSadCryIconThinClassic } from "../static/classic/f.js";
import { FaceSadCryIconDefault as FaceSadCryIconDefaultDuotone, FaceSadCryIconLight as FaceSadCryIconLightDuotone, FaceSadCryIconRegular as FaceSadCryIconRegularDuotone, FaceSadCryIconThin as FaceSadCryIconThinDuotone } from "../static/duotone/f.js";
import { FaceSadCryIconLight as FaceSadCryIconLightSharp, FaceSadCryIconRegular as FaceSadCryIconRegularSharp, FaceSadCryIconSolid as FaceSadCryIconSolidSharp, FaceSadCryIconThin as FaceSadCryIconThinSharp } from "../static/sharp/f.js";
import { FaceSadCryIconLight as FaceSadCryIconLightSharpDuotone, FaceSadCryIconRegular as FaceSadCryIconRegularSharpDuotone, FaceSadCryIconSolid as FaceSadCryIconSolidSharpDuotone, FaceSadCryIconThin as FaceSadCryIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSadCryIconLightClassic,
    "regular": FaceSadCryIconRegularClassic,
    "solid": FaceSadCryIconSolidClassic,
    "thin": FaceSadCryIconThinClassic,
  },
  "duotone": {
    "default": FaceSadCryIconDefaultDuotone,
    "light": FaceSadCryIconLightDuotone,
    "regular": FaceSadCryIconRegularDuotone,
    "thin": FaceSadCryIconThinDuotone,
  },
  "sharp": {
    "light": FaceSadCryIconLightSharp,
    "regular": FaceSadCryIconRegularSharp,
    "solid": FaceSadCryIconSolidSharp,
    "thin": FaceSadCryIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSadCryIconLightSharpDuotone,
    "regular": FaceSadCryIconRegularSharpDuotone,
    "solid": FaceSadCryIconSolidSharpDuotone,
    "thin": FaceSadCryIconThinSharpDuotone,
  },
};

export const FaceSadCryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
