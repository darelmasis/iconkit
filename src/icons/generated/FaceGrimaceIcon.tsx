import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrimaceIconLight as FaceGrimaceIconLightClassic, FaceGrimaceIconRegular as FaceGrimaceIconRegularClassic, FaceGrimaceIconSolid as FaceGrimaceIconSolidClassic, FaceGrimaceIconThin as FaceGrimaceIconThinClassic } from "../static/classic/f.js";
import { FaceGrimaceIconDefault as FaceGrimaceIconDefaultDuotone, FaceGrimaceIconLight as FaceGrimaceIconLightDuotone, FaceGrimaceIconRegular as FaceGrimaceIconRegularDuotone, FaceGrimaceIconThin as FaceGrimaceIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrimaceIconLight as FaceGrimaceIconLightSharp, FaceGrimaceIconRegular as FaceGrimaceIconRegularSharp, FaceGrimaceIconSolid as FaceGrimaceIconSolidSharp, FaceGrimaceIconThin as FaceGrimaceIconThinSharp } from "../static/sharp/f.js";
import { FaceGrimaceIconLight as FaceGrimaceIconLightSharpDuotone, FaceGrimaceIconRegular as FaceGrimaceIconRegularSharpDuotone, FaceGrimaceIconSolid as FaceGrimaceIconSolidSharpDuotone, FaceGrimaceIconThin as FaceGrimaceIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrimaceIconLightClassic,
    "regular": FaceGrimaceIconRegularClassic,
    "solid": FaceGrimaceIconSolidClassic,
    "thin": FaceGrimaceIconThinClassic,
  },
  "duotone": {
    "default": FaceGrimaceIconDefaultDuotone,
    "light": FaceGrimaceIconLightDuotone,
    "regular": FaceGrimaceIconRegularDuotone,
    "thin": FaceGrimaceIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrimaceIconLightSharp,
    "regular": FaceGrimaceIconRegularSharp,
    "solid": FaceGrimaceIconSolidSharp,
    "thin": FaceGrimaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrimaceIconLightSharpDuotone,
    "regular": FaceGrimaceIconRegularSharpDuotone,
    "solid": FaceGrimaceIconSolidSharpDuotone,
    "thin": FaceGrimaceIconThinSharpDuotone,
  },
};

export const FaceGrimaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
