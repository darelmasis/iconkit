import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileWinkIconLight as FaceSmileWinkIconLightClassic, FaceSmileWinkIconRegular as FaceSmileWinkIconRegularClassic, FaceSmileWinkIconSolid as FaceSmileWinkIconSolidClassic, FaceSmileWinkIconThin as FaceSmileWinkIconThinClassic } from "../static/classic/f.js";
import { FaceSmileWinkIconDefault as FaceSmileWinkIconDefaultDuotone, FaceSmileWinkIconLight as FaceSmileWinkIconLightDuotone, FaceSmileWinkIconRegular as FaceSmileWinkIconRegularDuotone, FaceSmileWinkIconThin as FaceSmileWinkIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileWinkIconLight as FaceSmileWinkIconLightSharp, FaceSmileWinkIconRegular as FaceSmileWinkIconRegularSharp, FaceSmileWinkIconSolid as FaceSmileWinkIconSolidSharp, FaceSmileWinkIconThin as FaceSmileWinkIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileWinkIconLight as FaceSmileWinkIconLightSharpDuotone, FaceSmileWinkIconRegular as FaceSmileWinkIconRegularSharpDuotone, FaceSmileWinkIconSolid as FaceSmileWinkIconSolidSharpDuotone, FaceSmileWinkIconThin as FaceSmileWinkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileWinkIconLightClassic,
    "regular": FaceSmileWinkIconRegularClassic,
    "solid": FaceSmileWinkIconSolidClassic,
    "thin": FaceSmileWinkIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileWinkIconDefaultDuotone,
    "light": FaceSmileWinkIconLightDuotone,
    "regular": FaceSmileWinkIconRegularDuotone,
    "thin": FaceSmileWinkIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileWinkIconLightSharp,
    "regular": FaceSmileWinkIconRegularSharp,
    "solid": FaceSmileWinkIconSolidSharp,
    "thin": FaceSmileWinkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileWinkIconLightSharpDuotone,
    "regular": FaceSmileWinkIconRegularSharpDuotone,
    "solid": FaceSmileWinkIconSolidSharpDuotone,
    "thin": FaceSmileWinkIconThinSharpDuotone,
  },
};

export const FaceSmileWinkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
