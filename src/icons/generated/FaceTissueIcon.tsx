import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceTissueIconLight as FaceTissueIconLightClassic, FaceTissueIconRegular as FaceTissueIconRegularClassic, FaceTissueIconSolid as FaceTissueIconSolidClassic, FaceTissueIconThin as FaceTissueIconThinClassic } from "../static/classic/f.js";
import { FaceTissueIconDefault as FaceTissueIconDefaultDuotone, FaceTissueIconLight as FaceTissueIconLightDuotone, FaceTissueIconRegular as FaceTissueIconRegularDuotone, FaceTissueIconThin as FaceTissueIconThinDuotone } from "../static/duotone/f.js";
import { FaceTissueIconLight as FaceTissueIconLightSharp, FaceTissueIconRegular as FaceTissueIconRegularSharp, FaceTissueIconSolid as FaceTissueIconSolidSharp, FaceTissueIconThin as FaceTissueIconThinSharp } from "../static/sharp/f.js";
import { FaceTissueIconLight as FaceTissueIconLightSharpDuotone, FaceTissueIconRegular as FaceTissueIconRegularSharpDuotone, FaceTissueIconSolid as FaceTissueIconSolidSharpDuotone, FaceTissueIconThin as FaceTissueIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceTissueIconLightClassic,
    "regular": FaceTissueIconRegularClassic,
    "solid": FaceTissueIconSolidClassic,
    "thin": FaceTissueIconThinClassic,
  },
  "duotone": {
    "default": FaceTissueIconDefaultDuotone,
    "light": FaceTissueIconLightDuotone,
    "regular": FaceTissueIconRegularDuotone,
    "thin": FaceTissueIconThinDuotone,
  },
  "sharp": {
    "light": FaceTissueIconLightSharp,
    "regular": FaceTissueIconRegularSharp,
    "solid": FaceTissueIconSolidSharp,
    "thin": FaceTissueIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceTissueIconLightSharpDuotone,
    "regular": FaceTissueIconRegularSharpDuotone,
    "solid": FaceTissueIconSolidSharpDuotone,
    "thin": FaceTissueIconThinSharpDuotone,
  },
};

export const FaceTissueIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
