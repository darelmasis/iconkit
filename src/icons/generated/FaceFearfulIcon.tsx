import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceFearfulIconLight as FaceFearfulIconLightClassic, FaceFearfulIconRegular as FaceFearfulIconRegularClassic, FaceFearfulIconSolid as FaceFearfulIconSolidClassic, FaceFearfulIconThin as FaceFearfulIconThinClassic } from "../static/classic/f.js";
import { FaceFearfulIconDefault as FaceFearfulIconDefaultDuotone, FaceFearfulIconLight as FaceFearfulIconLightDuotone, FaceFearfulIconRegular as FaceFearfulIconRegularDuotone, FaceFearfulIconThin as FaceFearfulIconThinDuotone } from "../static/duotone/f.js";
import { FaceFearfulIconLight as FaceFearfulIconLightSharp, FaceFearfulIconRegular as FaceFearfulIconRegularSharp, FaceFearfulIconSolid as FaceFearfulIconSolidSharp, FaceFearfulIconThin as FaceFearfulIconThinSharp } from "../static/sharp/f.js";
import { FaceFearfulIconLight as FaceFearfulIconLightSharpDuotone, FaceFearfulIconRegular as FaceFearfulIconRegularSharpDuotone, FaceFearfulIconSolid as FaceFearfulIconSolidSharpDuotone, FaceFearfulIconThin as FaceFearfulIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceFearfulIconLightClassic,
    "regular": FaceFearfulIconRegularClassic,
    "solid": FaceFearfulIconSolidClassic,
    "thin": FaceFearfulIconThinClassic,
  },
  "duotone": {
    "default": FaceFearfulIconDefaultDuotone,
    "light": FaceFearfulIconLightDuotone,
    "regular": FaceFearfulIconRegularDuotone,
    "thin": FaceFearfulIconThinDuotone,
  },
  "sharp": {
    "light": FaceFearfulIconLightSharp,
    "regular": FaceFearfulIconRegularSharp,
    "solid": FaceFearfulIconSolidSharp,
    "thin": FaceFearfulIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceFearfulIconLightSharpDuotone,
    "regular": FaceFearfulIconRegularSharpDuotone,
    "solid": FaceFearfulIconSolidSharpDuotone,
    "thin": FaceFearfulIconThinSharpDuotone,
  },
};

export const FaceFearfulIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
