import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceEyesXmarksIconLight as FaceEyesXmarksIconLightClassic, FaceEyesXmarksIconRegular as FaceEyesXmarksIconRegularClassic, FaceEyesXmarksIconSolid as FaceEyesXmarksIconSolidClassic, FaceEyesXmarksIconThin as FaceEyesXmarksIconThinClassic } from "../static/classic/f.js";
import { FaceEyesXmarksIconDefault as FaceEyesXmarksIconDefaultDuotone, FaceEyesXmarksIconLight as FaceEyesXmarksIconLightDuotone, FaceEyesXmarksIconRegular as FaceEyesXmarksIconRegularDuotone, FaceEyesXmarksIconThin as FaceEyesXmarksIconThinDuotone } from "../static/duotone/f.js";
import { FaceEyesXmarksIconLight as FaceEyesXmarksIconLightSharp, FaceEyesXmarksIconRegular as FaceEyesXmarksIconRegularSharp, FaceEyesXmarksIconSolid as FaceEyesXmarksIconSolidSharp, FaceEyesXmarksIconThin as FaceEyesXmarksIconThinSharp } from "../static/sharp/f.js";
import { FaceEyesXmarksIconLight as FaceEyesXmarksIconLightSharpDuotone, FaceEyesXmarksIconRegular as FaceEyesXmarksIconRegularSharpDuotone, FaceEyesXmarksIconSolid as FaceEyesXmarksIconSolidSharpDuotone, FaceEyesXmarksIconThin as FaceEyesXmarksIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceEyesXmarksIconLightClassic,
    "regular": FaceEyesXmarksIconRegularClassic,
    "solid": FaceEyesXmarksIconSolidClassic,
    "thin": FaceEyesXmarksIconThinClassic,
  },
  "duotone": {
    "default": FaceEyesXmarksIconDefaultDuotone,
    "light": FaceEyesXmarksIconLightDuotone,
    "regular": FaceEyesXmarksIconRegularDuotone,
    "thin": FaceEyesXmarksIconThinDuotone,
  },
  "sharp": {
    "light": FaceEyesXmarksIconLightSharp,
    "regular": FaceEyesXmarksIconRegularSharp,
    "solid": FaceEyesXmarksIconSolidSharp,
    "thin": FaceEyesXmarksIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceEyesXmarksIconLightSharpDuotone,
    "regular": FaceEyesXmarksIconRegularSharpDuotone,
    "solid": FaceEyesXmarksIconSolidSharpDuotone,
    "thin": FaceEyesXmarksIconThinSharpDuotone,
  },
};

export const FaceEyesXmarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
