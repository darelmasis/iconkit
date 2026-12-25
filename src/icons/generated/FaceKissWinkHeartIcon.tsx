import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceKissWinkHeartIconLight as FaceKissWinkHeartIconLightClassic, FaceKissWinkHeartIconRegular as FaceKissWinkHeartIconRegularClassic, FaceKissWinkHeartIconSolid as FaceKissWinkHeartIconSolidClassic, FaceKissWinkHeartIconThin as FaceKissWinkHeartIconThinClassic } from "../static/classic/f.js";
import { FaceKissWinkHeartIconDefault as FaceKissWinkHeartIconDefaultDuotone, FaceKissWinkHeartIconLight as FaceKissWinkHeartIconLightDuotone, FaceKissWinkHeartIconRegular as FaceKissWinkHeartIconRegularDuotone, FaceKissWinkHeartIconThin as FaceKissWinkHeartIconThinDuotone } from "../static/duotone/f.js";
import { FaceKissWinkHeartIconLight as FaceKissWinkHeartIconLightSharp, FaceKissWinkHeartIconRegular as FaceKissWinkHeartIconRegularSharp, FaceKissWinkHeartIconSolid as FaceKissWinkHeartIconSolidSharp, FaceKissWinkHeartIconThin as FaceKissWinkHeartIconThinSharp } from "../static/sharp/f.js";
import { FaceKissWinkHeartIconLight as FaceKissWinkHeartIconLightSharpDuotone, FaceKissWinkHeartIconRegular as FaceKissWinkHeartIconRegularSharpDuotone, FaceKissWinkHeartIconSolid as FaceKissWinkHeartIconSolidSharpDuotone, FaceKissWinkHeartIconThin as FaceKissWinkHeartIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceKissWinkHeartIconLightClassic,
    "regular": FaceKissWinkHeartIconRegularClassic,
    "solid": FaceKissWinkHeartIconSolidClassic,
    "thin": FaceKissWinkHeartIconThinClassic,
  },
  "duotone": {
    "default": FaceKissWinkHeartIconDefaultDuotone,
    "light": FaceKissWinkHeartIconLightDuotone,
    "regular": FaceKissWinkHeartIconRegularDuotone,
    "thin": FaceKissWinkHeartIconThinDuotone,
  },
  "sharp": {
    "light": FaceKissWinkHeartIconLightSharp,
    "regular": FaceKissWinkHeartIconRegularSharp,
    "solid": FaceKissWinkHeartIconSolidSharp,
    "thin": FaceKissWinkHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceKissWinkHeartIconLightSharpDuotone,
    "regular": FaceKissWinkHeartIconRegularSharpDuotone,
    "solid": FaceKissWinkHeartIconSolidSharpDuotone,
    "thin": FaceKissWinkHeartIconThinSharpDuotone,
  },
};

export const FaceKissWinkHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
