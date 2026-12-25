import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RaygunIconLight as RaygunIconLightClassic, RaygunIconRegular as RaygunIconRegularClassic, RaygunIconSolid as RaygunIconSolidClassic, RaygunIconThin as RaygunIconThinClassic } from "../static/classic/r.js";
import { RaygunIconDefault as RaygunIconDefaultDuotone, RaygunIconLight as RaygunIconLightDuotone, RaygunIconRegular as RaygunIconRegularDuotone, RaygunIconThin as RaygunIconThinDuotone } from "../static/duotone/r.js";
import { RaygunIconLight as RaygunIconLightSharp, RaygunIconRegular as RaygunIconRegularSharp, RaygunIconSolid as RaygunIconSolidSharp, RaygunIconThin as RaygunIconThinSharp } from "../static/sharp/r.js";
import { RaygunIconLight as RaygunIconLightSharpDuotone, RaygunIconRegular as RaygunIconRegularSharpDuotone, RaygunIconSolid as RaygunIconSolidSharpDuotone, RaygunIconThin as RaygunIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RaygunIconLightClassic,
    "regular": RaygunIconRegularClassic,
    "solid": RaygunIconSolidClassic,
    "thin": RaygunIconThinClassic,
  },
  "duotone": {
    "default": RaygunIconDefaultDuotone,
    "light": RaygunIconLightDuotone,
    "regular": RaygunIconRegularDuotone,
    "thin": RaygunIconThinDuotone,
  },
  "sharp": {
    "light": RaygunIconLightSharp,
    "regular": RaygunIconRegularSharp,
    "solid": RaygunIconSolidSharp,
    "thin": RaygunIconThinSharp,
  },
  "sharp-duotone": {
    "light": RaygunIconLightSharpDuotone,
    "regular": RaygunIconRegularSharpDuotone,
    "solid": RaygunIconSolidSharpDuotone,
    "thin": RaygunIconThinSharpDuotone,
  },
};

export const RaygunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
