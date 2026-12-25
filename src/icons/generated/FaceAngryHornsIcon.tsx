import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceAngryHornsIconLight as FaceAngryHornsIconLightClassic, FaceAngryHornsIconRegular as FaceAngryHornsIconRegularClassic, FaceAngryHornsIconSolid as FaceAngryHornsIconSolidClassic, FaceAngryHornsIconThin as FaceAngryHornsIconThinClassic } from "../static/classic/f.js";
import { FaceAngryHornsIconDefault as FaceAngryHornsIconDefaultDuotone, FaceAngryHornsIconLight as FaceAngryHornsIconLightDuotone, FaceAngryHornsIconRegular as FaceAngryHornsIconRegularDuotone, FaceAngryHornsIconThin as FaceAngryHornsIconThinDuotone } from "../static/duotone/f.js";
import { FaceAngryHornsIconLight as FaceAngryHornsIconLightSharp, FaceAngryHornsIconRegular as FaceAngryHornsIconRegularSharp, FaceAngryHornsIconSolid as FaceAngryHornsIconSolidSharp, FaceAngryHornsIconThin as FaceAngryHornsIconThinSharp } from "../static/sharp/f.js";
import { FaceAngryHornsIconLight as FaceAngryHornsIconLightSharpDuotone, FaceAngryHornsIconRegular as FaceAngryHornsIconRegularSharpDuotone, FaceAngryHornsIconSolid as FaceAngryHornsIconSolidSharpDuotone, FaceAngryHornsIconThin as FaceAngryHornsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceAngryHornsIconLightClassic,
    "regular": FaceAngryHornsIconRegularClassic,
    "solid": FaceAngryHornsIconSolidClassic,
    "thin": FaceAngryHornsIconThinClassic,
  },
  "duotone": {
    "default": FaceAngryHornsIconDefaultDuotone,
    "light": FaceAngryHornsIconLightDuotone,
    "regular": FaceAngryHornsIconRegularDuotone,
    "thin": FaceAngryHornsIconThinDuotone,
  },
  "sharp": {
    "light": FaceAngryHornsIconLightSharp,
    "regular": FaceAngryHornsIconRegularSharp,
    "solid": FaceAngryHornsIconSolidSharp,
    "thin": FaceAngryHornsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceAngryHornsIconLightSharpDuotone,
    "regular": FaceAngryHornsIconRegularSharpDuotone,
    "solid": FaceAngryHornsIconSolidSharpDuotone,
    "thin": FaceAngryHornsIconThinSharpDuotone,
  },
};

export const FaceAngryHornsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
