import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceWearyIconLight as FaceWearyIconLightClassic, FaceWearyIconRegular as FaceWearyIconRegularClassic, FaceWearyIconSolid as FaceWearyIconSolidClassic, FaceWearyIconThin as FaceWearyIconThinClassic } from "../static/classic/f.js";
import { FaceWearyIconDefault as FaceWearyIconDefaultDuotone, FaceWearyIconLight as FaceWearyIconLightDuotone, FaceWearyIconRegular as FaceWearyIconRegularDuotone, FaceWearyIconThin as FaceWearyIconThinDuotone } from "../static/duotone/f.js";
import { FaceWearyIconLight as FaceWearyIconLightSharp, FaceWearyIconRegular as FaceWearyIconRegularSharp, FaceWearyIconSolid as FaceWearyIconSolidSharp, FaceWearyIconThin as FaceWearyIconThinSharp } from "../static/sharp/f.js";
import { FaceWearyIconLight as FaceWearyIconLightSharpDuotone, FaceWearyIconRegular as FaceWearyIconRegularSharpDuotone, FaceWearyIconSolid as FaceWearyIconSolidSharpDuotone, FaceWearyIconThin as FaceWearyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceWearyIconLightClassic,
    "regular": FaceWearyIconRegularClassic,
    "solid": FaceWearyIconSolidClassic,
    "thin": FaceWearyIconThinClassic,
  },
  "duotone": {
    "default": FaceWearyIconDefaultDuotone,
    "light": FaceWearyIconLightDuotone,
    "regular": FaceWearyIconRegularDuotone,
    "thin": FaceWearyIconThinDuotone,
  },
  "sharp": {
    "light": FaceWearyIconLightSharp,
    "regular": FaceWearyIconRegularSharp,
    "solid": FaceWearyIconSolidSharp,
    "thin": FaceWearyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceWearyIconLightSharpDuotone,
    "regular": FaceWearyIconRegularSharpDuotone,
    "solid": FaceWearyIconSolidSharpDuotone,
    "thin": FaceWearyIconThinSharpDuotone,
  },
};

export const FaceWearyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
