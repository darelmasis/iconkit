import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHandOverMouthIconLight as FaceHandOverMouthIconLightClassic, FaceHandOverMouthIconRegular as FaceHandOverMouthIconRegularClassic, FaceHandOverMouthIconSolid as FaceHandOverMouthIconSolidClassic, FaceHandOverMouthIconThin as FaceHandOverMouthIconThinClassic } from "../static/classic/f.js";
import { FaceHandOverMouthIconDefault as FaceHandOverMouthIconDefaultDuotone, FaceHandOverMouthIconLight as FaceHandOverMouthIconLightDuotone, FaceHandOverMouthIconRegular as FaceHandOverMouthIconRegularDuotone, FaceHandOverMouthIconThin as FaceHandOverMouthIconThinDuotone } from "../static/duotone/f.js";
import { FaceHandOverMouthIconLight as FaceHandOverMouthIconLightSharp, FaceHandOverMouthIconRegular as FaceHandOverMouthIconRegularSharp, FaceHandOverMouthIconSolid as FaceHandOverMouthIconSolidSharp, FaceHandOverMouthIconThin as FaceHandOverMouthIconThinSharp } from "../static/sharp/f.js";
import { FaceHandOverMouthIconLight as FaceHandOverMouthIconLightSharpDuotone, FaceHandOverMouthIconRegular as FaceHandOverMouthIconRegularSharpDuotone, FaceHandOverMouthIconSolid as FaceHandOverMouthIconSolidSharpDuotone, FaceHandOverMouthIconThin as FaceHandOverMouthIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHandOverMouthIconLightClassic,
    "regular": FaceHandOverMouthIconRegularClassic,
    "solid": FaceHandOverMouthIconSolidClassic,
    "thin": FaceHandOverMouthIconThinClassic,
  },
  "duotone": {
    "default": FaceHandOverMouthIconDefaultDuotone,
    "light": FaceHandOverMouthIconLightDuotone,
    "regular": FaceHandOverMouthIconRegularDuotone,
    "thin": FaceHandOverMouthIconThinDuotone,
  },
  "sharp": {
    "light": FaceHandOverMouthIconLightSharp,
    "regular": FaceHandOverMouthIconRegularSharp,
    "solid": FaceHandOverMouthIconSolidSharp,
    "thin": FaceHandOverMouthIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHandOverMouthIconLightSharpDuotone,
    "regular": FaceHandOverMouthIconRegularSharpDuotone,
    "solid": FaceHandOverMouthIconSolidSharpDuotone,
    "thin": FaceHandOverMouthIconThinSharpDuotone,
  },
};

export const FaceHandOverMouthIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
