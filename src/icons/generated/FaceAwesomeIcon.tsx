import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceAwesomeIconLight as FaceAwesomeIconLightClassic, FaceAwesomeIconRegular as FaceAwesomeIconRegularClassic, FaceAwesomeIconSolid as FaceAwesomeIconSolidClassic, FaceAwesomeIconThin as FaceAwesomeIconThinClassic } from "../static/classic/f.js";
import { FaceAwesomeIconDefault as FaceAwesomeIconDefaultDuotone, FaceAwesomeIconLight as FaceAwesomeIconLightDuotone, FaceAwesomeIconRegular as FaceAwesomeIconRegularDuotone, FaceAwesomeIconThin as FaceAwesomeIconThinDuotone } from "../static/duotone/f.js";
import { FaceAwesomeIconLight as FaceAwesomeIconLightSharp, FaceAwesomeIconRegular as FaceAwesomeIconRegularSharp, FaceAwesomeIconSolid as FaceAwesomeIconSolidSharp, FaceAwesomeIconThin as FaceAwesomeIconThinSharp } from "../static/sharp/f.js";
import { FaceAwesomeIconLight as FaceAwesomeIconLightSharpDuotone, FaceAwesomeIconRegular as FaceAwesomeIconRegularSharpDuotone, FaceAwesomeIconSolid as FaceAwesomeIconSolidSharpDuotone, FaceAwesomeIconThin as FaceAwesomeIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceAwesomeIconLightClassic,
    "regular": FaceAwesomeIconRegularClassic,
    "solid": FaceAwesomeIconSolidClassic,
    "thin": FaceAwesomeIconThinClassic,
  },
  "duotone": {
    "default": FaceAwesomeIconDefaultDuotone,
    "light": FaceAwesomeIconLightDuotone,
    "regular": FaceAwesomeIconRegularDuotone,
    "thin": FaceAwesomeIconThinDuotone,
  },
  "sharp": {
    "light": FaceAwesomeIconLightSharp,
    "regular": FaceAwesomeIconRegularSharp,
    "solid": FaceAwesomeIconSolidSharp,
    "thin": FaceAwesomeIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceAwesomeIconLightSharpDuotone,
    "regular": FaceAwesomeIconRegularSharpDuotone,
    "solid": FaceAwesomeIconSolidSharpDuotone,
    "thin": FaceAwesomeIconThinSharpDuotone,
  },
};

export const FaceAwesomeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
