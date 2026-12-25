import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceIciclesIconLight as FaceIciclesIconLightClassic, FaceIciclesIconRegular as FaceIciclesIconRegularClassic, FaceIciclesIconSolid as FaceIciclesIconSolidClassic, FaceIciclesIconThin as FaceIciclesIconThinClassic } from "../static/classic/f.js";
import { FaceIciclesIconDefault as FaceIciclesIconDefaultDuotone, FaceIciclesIconLight as FaceIciclesIconLightDuotone, FaceIciclesIconRegular as FaceIciclesIconRegularDuotone, FaceIciclesIconThin as FaceIciclesIconThinDuotone } from "../static/duotone/f.js";
import { FaceIciclesIconLight as FaceIciclesIconLightSharp, FaceIciclesIconRegular as FaceIciclesIconRegularSharp, FaceIciclesIconSolid as FaceIciclesIconSolidSharp, FaceIciclesIconThin as FaceIciclesIconThinSharp } from "../static/sharp/f.js";
import { FaceIciclesIconLight as FaceIciclesIconLightSharpDuotone, FaceIciclesIconRegular as FaceIciclesIconRegularSharpDuotone, FaceIciclesIconSolid as FaceIciclesIconSolidSharpDuotone, FaceIciclesIconThin as FaceIciclesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceIciclesIconLightClassic,
    "regular": FaceIciclesIconRegularClassic,
    "solid": FaceIciclesIconSolidClassic,
    "thin": FaceIciclesIconThinClassic,
  },
  "duotone": {
    "default": FaceIciclesIconDefaultDuotone,
    "light": FaceIciclesIconLightDuotone,
    "regular": FaceIciclesIconRegularDuotone,
    "thin": FaceIciclesIconThinDuotone,
  },
  "sharp": {
    "light": FaceIciclesIconLightSharp,
    "regular": FaceIciclesIconRegularSharp,
    "solid": FaceIciclesIconSolidSharp,
    "thin": FaceIciclesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceIciclesIconLightSharpDuotone,
    "regular": FaceIciclesIconRegularSharpDuotone,
    "solid": FaceIciclesIconSolidSharpDuotone,
    "thin": FaceIciclesIconThinSharpDuotone,
  },
};

export const FaceIciclesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
