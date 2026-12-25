import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceKissIconLight as FaceKissIconLightClassic, FaceKissIconRegular as FaceKissIconRegularClassic, FaceKissIconSolid as FaceKissIconSolidClassic, FaceKissIconThin as FaceKissIconThinClassic } from "../static/classic/f.js";
import { FaceKissIconDefault as FaceKissIconDefaultDuotone, FaceKissIconLight as FaceKissIconLightDuotone, FaceKissIconRegular as FaceKissIconRegularDuotone, FaceKissIconThin as FaceKissIconThinDuotone } from "../static/duotone/f.js";
import { FaceKissIconLight as FaceKissIconLightSharp, FaceKissIconRegular as FaceKissIconRegularSharp, FaceKissIconSolid as FaceKissIconSolidSharp, FaceKissIconThin as FaceKissIconThinSharp } from "../static/sharp/f.js";
import { FaceKissIconLight as FaceKissIconLightSharpDuotone, FaceKissIconRegular as FaceKissIconRegularSharpDuotone, FaceKissIconSolid as FaceKissIconSolidSharpDuotone, FaceKissIconThin as FaceKissIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceKissIconLightClassic,
    "regular": FaceKissIconRegularClassic,
    "solid": FaceKissIconSolidClassic,
    "thin": FaceKissIconThinClassic,
  },
  "duotone": {
    "default": FaceKissIconDefaultDuotone,
    "light": FaceKissIconLightDuotone,
    "regular": FaceKissIconRegularDuotone,
    "thin": FaceKissIconThinDuotone,
  },
  "sharp": {
    "light": FaceKissIconLightSharp,
    "regular": FaceKissIconRegularSharp,
    "solid": FaceKissIconSolidSharp,
    "thin": FaceKissIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceKissIconLightSharpDuotone,
    "regular": FaceKissIconRegularSharpDuotone,
    "solid": FaceKissIconSolidSharpDuotone,
    "thin": FaceKissIconThinSharpDuotone,
  },
};

export const FaceKissIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
