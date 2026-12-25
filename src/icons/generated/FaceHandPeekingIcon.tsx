import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceHandPeekingIconLight as FaceHandPeekingIconLightClassic, FaceHandPeekingIconRegular as FaceHandPeekingIconRegularClassic, FaceHandPeekingIconSolid as FaceHandPeekingIconSolidClassic, FaceHandPeekingIconThin as FaceHandPeekingIconThinClassic } from "../static/classic/f.js";
import { FaceHandPeekingIconDefault as FaceHandPeekingIconDefaultDuotone, FaceHandPeekingIconLight as FaceHandPeekingIconLightDuotone, FaceHandPeekingIconRegular as FaceHandPeekingIconRegularDuotone, FaceHandPeekingIconThin as FaceHandPeekingIconThinDuotone } from "../static/duotone/f.js";
import { FaceHandPeekingIconLight as FaceHandPeekingIconLightSharp, FaceHandPeekingIconRegular as FaceHandPeekingIconRegularSharp, FaceHandPeekingIconSolid as FaceHandPeekingIconSolidSharp, FaceHandPeekingIconThin as FaceHandPeekingIconThinSharp } from "../static/sharp/f.js";
import { FaceHandPeekingIconLight as FaceHandPeekingIconLightSharpDuotone, FaceHandPeekingIconRegular as FaceHandPeekingIconRegularSharpDuotone, FaceHandPeekingIconSolid as FaceHandPeekingIconSolidSharpDuotone, FaceHandPeekingIconThin as FaceHandPeekingIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceHandPeekingIconLightClassic,
    "regular": FaceHandPeekingIconRegularClassic,
    "solid": FaceHandPeekingIconSolidClassic,
    "thin": FaceHandPeekingIconThinClassic,
  },
  "duotone": {
    "default": FaceHandPeekingIconDefaultDuotone,
    "light": FaceHandPeekingIconLightDuotone,
    "regular": FaceHandPeekingIconRegularDuotone,
    "thin": FaceHandPeekingIconThinDuotone,
  },
  "sharp": {
    "light": FaceHandPeekingIconLightSharp,
    "regular": FaceHandPeekingIconRegularSharp,
    "solid": FaceHandPeekingIconSolidSharp,
    "thin": FaceHandPeekingIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceHandPeekingIconLightSharpDuotone,
    "regular": FaceHandPeekingIconRegularSharpDuotone,
    "solid": FaceHandPeekingIconSolidSharpDuotone,
    "thin": FaceHandPeekingIconThinSharpDuotone,
  },
};

export const FaceHandPeekingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
