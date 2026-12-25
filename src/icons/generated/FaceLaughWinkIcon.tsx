import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceLaughWinkIconLight as FaceLaughWinkIconLightClassic, FaceLaughWinkIconRegular as FaceLaughWinkIconRegularClassic, FaceLaughWinkIconSolid as FaceLaughWinkIconSolidClassic, FaceLaughWinkIconThin as FaceLaughWinkIconThinClassic } from "../static/classic/f.js";
import { FaceLaughWinkIconDefault as FaceLaughWinkIconDefaultDuotone, FaceLaughWinkIconLight as FaceLaughWinkIconLightDuotone, FaceLaughWinkIconRegular as FaceLaughWinkIconRegularDuotone, FaceLaughWinkIconThin as FaceLaughWinkIconThinDuotone } from "../static/duotone/f.js";
import { FaceLaughWinkIconLight as FaceLaughWinkIconLightSharp, FaceLaughWinkIconRegular as FaceLaughWinkIconRegularSharp, FaceLaughWinkIconSolid as FaceLaughWinkIconSolidSharp, FaceLaughWinkIconThin as FaceLaughWinkIconThinSharp } from "../static/sharp/f.js";
import { FaceLaughWinkIconLight as FaceLaughWinkIconLightSharpDuotone, FaceLaughWinkIconRegular as FaceLaughWinkIconRegularSharpDuotone, FaceLaughWinkIconSolid as FaceLaughWinkIconSolidSharpDuotone, FaceLaughWinkIconThin as FaceLaughWinkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceLaughWinkIconLightClassic,
    "regular": FaceLaughWinkIconRegularClassic,
    "solid": FaceLaughWinkIconSolidClassic,
    "thin": FaceLaughWinkIconThinClassic,
  },
  "duotone": {
    "default": FaceLaughWinkIconDefaultDuotone,
    "light": FaceLaughWinkIconLightDuotone,
    "regular": FaceLaughWinkIconRegularDuotone,
    "thin": FaceLaughWinkIconThinDuotone,
  },
  "sharp": {
    "light": FaceLaughWinkIconLightSharp,
    "regular": FaceLaughWinkIconRegularSharp,
    "solid": FaceLaughWinkIconSolidSharp,
    "thin": FaceLaughWinkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceLaughWinkIconLightSharpDuotone,
    "regular": FaceLaughWinkIconRegularSharpDuotone,
    "solid": FaceLaughWinkIconSolidSharpDuotone,
    "thin": FaceLaughWinkIconThinSharpDuotone,
  },
};

export const FaceLaughWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
