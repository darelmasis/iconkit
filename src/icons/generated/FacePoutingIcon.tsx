import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FacePoutingIconLight as FacePoutingIconLightClassic, FacePoutingIconRegular as FacePoutingIconRegularClassic, FacePoutingIconSolid as FacePoutingIconSolidClassic, FacePoutingIconThin as FacePoutingIconThinClassic } from "../static/classic/f.js";
import { FacePoutingIconDefault as FacePoutingIconDefaultDuotone, FacePoutingIconLight as FacePoutingIconLightDuotone, FacePoutingIconRegular as FacePoutingIconRegularDuotone, FacePoutingIconThin as FacePoutingIconThinDuotone } from "../static/duotone/f.js";
import { FacePoutingIconLight as FacePoutingIconLightSharp, FacePoutingIconRegular as FacePoutingIconRegularSharp, FacePoutingIconSolid as FacePoutingIconSolidSharp, FacePoutingIconThin as FacePoutingIconThinSharp } from "../static/sharp/f.js";
import { FacePoutingIconLight as FacePoutingIconLightSharpDuotone, FacePoutingIconRegular as FacePoutingIconRegularSharpDuotone, FacePoutingIconSolid as FacePoutingIconSolidSharpDuotone, FacePoutingIconThin as FacePoutingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FacePoutingIconLightClassic,
    "regular": FacePoutingIconRegularClassic,
    "solid": FacePoutingIconSolidClassic,
    "thin": FacePoutingIconThinClassic,
  },
  "duotone": {
    "default": FacePoutingIconDefaultDuotone,
    "light": FacePoutingIconLightDuotone,
    "regular": FacePoutingIconRegularDuotone,
    "thin": FacePoutingIconThinDuotone,
  },
  "sharp": {
    "light": FacePoutingIconLightSharp,
    "regular": FacePoutingIconRegularSharp,
    "solid": FacePoutingIconSolidSharp,
    "thin": FacePoutingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FacePoutingIconLightSharpDuotone,
    "regular": FacePoutingIconRegularSharpDuotone,
    "solid": FacePoutingIconSolidSharpDuotone,
    "thin": FacePoutingIconThinSharpDuotone,
  },
};

export const FacePoutingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
