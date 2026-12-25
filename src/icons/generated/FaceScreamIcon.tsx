import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceScreamIconLight as FaceScreamIconLightClassic, FaceScreamIconRegular as FaceScreamIconRegularClassic, FaceScreamIconSolid as FaceScreamIconSolidClassic, FaceScreamIconThin as FaceScreamIconThinClassic } from "../static/classic/f.js";
import { FaceScreamIconDefault as FaceScreamIconDefaultDuotone, FaceScreamIconLight as FaceScreamIconLightDuotone, FaceScreamIconRegular as FaceScreamIconRegularDuotone, FaceScreamIconThin as FaceScreamIconThinDuotone } from "../static/duotone/f.js";
import { FaceScreamIconLight as FaceScreamIconLightSharp, FaceScreamIconRegular as FaceScreamIconRegularSharp, FaceScreamIconSolid as FaceScreamIconSolidSharp, FaceScreamIconThin as FaceScreamIconThinSharp } from "../static/sharp/f.js";
import { FaceScreamIconLight as FaceScreamIconLightSharpDuotone, FaceScreamIconRegular as FaceScreamIconRegularSharpDuotone, FaceScreamIconSolid as FaceScreamIconSolidSharpDuotone, FaceScreamIconThin as FaceScreamIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceScreamIconLightClassic,
    "regular": FaceScreamIconRegularClassic,
    "solid": FaceScreamIconSolidClassic,
    "thin": FaceScreamIconThinClassic,
  },
  "duotone": {
    "default": FaceScreamIconDefaultDuotone,
    "light": FaceScreamIconLightDuotone,
    "regular": FaceScreamIconRegularDuotone,
    "thin": FaceScreamIconThinDuotone,
  },
  "sharp": {
    "light": FaceScreamIconLightSharp,
    "regular": FaceScreamIconRegularSharp,
    "solid": FaceScreamIconSolidSharp,
    "thin": FaceScreamIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceScreamIconLightSharpDuotone,
    "regular": FaceScreamIconRegularSharpDuotone,
    "solid": FaceScreamIconSolidSharpDuotone,
    "thin": FaceScreamIconThinSharpDuotone,
  },
};

export const FaceScreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
