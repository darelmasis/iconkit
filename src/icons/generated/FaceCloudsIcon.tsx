import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceCloudsIconLight as FaceCloudsIconLightClassic, FaceCloudsIconRegular as FaceCloudsIconRegularClassic, FaceCloudsIconSolid as FaceCloudsIconSolidClassic, FaceCloudsIconThin as FaceCloudsIconThinClassic } from "../static/classic/f.js";
import { FaceCloudsIconDefault as FaceCloudsIconDefaultDuotone, FaceCloudsIconLight as FaceCloudsIconLightDuotone, FaceCloudsIconRegular as FaceCloudsIconRegularDuotone, FaceCloudsIconThin as FaceCloudsIconThinDuotone } from "../static/duotone/f.js";
import { FaceCloudsIconLight as FaceCloudsIconLightSharp, FaceCloudsIconRegular as FaceCloudsIconRegularSharp, FaceCloudsIconSolid as FaceCloudsIconSolidSharp, FaceCloudsIconThin as FaceCloudsIconThinSharp } from "../static/sharp/f.js";
import { FaceCloudsIconLight as FaceCloudsIconLightSharpDuotone, FaceCloudsIconRegular as FaceCloudsIconRegularSharpDuotone, FaceCloudsIconSolid as FaceCloudsIconSolidSharpDuotone, FaceCloudsIconThin as FaceCloudsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceCloudsIconLightClassic,
    "regular": FaceCloudsIconRegularClassic,
    "solid": FaceCloudsIconSolidClassic,
    "thin": FaceCloudsIconThinClassic,
  },
  "duotone": {
    "default": FaceCloudsIconDefaultDuotone,
    "light": FaceCloudsIconLightDuotone,
    "regular": FaceCloudsIconRegularDuotone,
    "thin": FaceCloudsIconThinDuotone,
  },
  "sharp": {
    "light": FaceCloudsIconLightSharp,
    "regular": FaceCloudsIconRegularSharp,
    "solid": FaceCloudsIconSolidSharp,
    "thin": FaceCloudsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceCloudsIconLightSharpDuotone,
    "regular": FaceCloudsIconRegularSharpDuotone,
    "solid": FaceCloudsIconSolidSharpDuotone,
    "thin": FaceCloudsIconThinSharpDuotone,
  },
};

export const FaceCloudsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
