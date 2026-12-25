import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSadTearIconLight as FaceSadTearIconLightClassic, FaceSadTearIconRegular as FaceSadTearIconRegularClassic, FaceSadTearIconSolid as FaceSadTearIconSolidClassic, FaceSadTearIconThin as FaceSadTearIconThinClassic } from "../static/classic/f.js";
import { FaceSadTearIconDefault as FaceSadTearIconDefaultDuotone, FaceSadTearIconLight as FaceSadTearIconLightDuotone, FaceSadTearIconRegular as FaceSadTearIconRegularDuotone, FaceSadTearIconThin as FaceSadTearIconThinDuotone } from "../static/duotone/f.js";
import { FaceSadTearIconLight as FaceSadTearIconLightSharp, FaceSadTearIconRegular as FaceSadTearIconRegularSharp, FaceSadTearIconSolid as FaceSadTearIconSolidSharp, FaceSadTearIconThin as FaceSadTearIconThinSharp } from "../static/sharp/f.js";
import { FaceSadTearIconLight as FaceSadTearIconLightSharpDuotone, FaceSadTearIconRegular as FaceSadTearIconRegularSharpDuotone, FaceSadTearIconSolid as FaceSadTearIconSolidSharpDuotone, FaceSadTearIconThin as FaceSadTearIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSadTearIconLightClassic,
    "regular": FaceSadTearIconRegularClassic,
    "solid": FaceSadTearIconSolidClassic,
    "thin": FaceSadTearIconThinClassic,
  },
  "duotone": {
    "default": FaceSadTearIconDefaultDuotone,
    "light": FaceSadTearIconLightDuotone,
    "regular": FaceSadTearIconRegularDuotone,
    "thin": FaceSadTearIconThinDuotone,
  },
  "sharp": {
    "light": FaceSadTearIconLightSharp,
    "regular": FaceSadTearIconRegularSharp,
    "solid": FaceSadTearIconSolidSharp,
    "thin": FaceSadTearIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSadTearIconLightSharpDuotone,
    "regular": FaceSadTearIconRegularSharpDuotone,
    "solid": FaceSadTearIconSolidSharpDuotone,
    "thin": FaceSadTearIconThinSharpDuotone,
  },
};

export const FaceSadTearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
