import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceGrinWideIconLight as FaceGrinWideIconLightClassic, FaceGrinWideIconRegular as FaceGrinWideIconRegularClassic, FaceGrinWideIconSolid as FaceGrinWideIconSolidClassic, FaceGrinWideIconThin as FaceGrinWideIconThinClassic } from "../static/classic/f.js";
import { FaceGrinWideIconDefault as FaceGrinWideIconDefaultDuotone, FaceGrinWideIconLight as FaceGrinWideIconLightDuotone, FaceGrinWideIconRegular as FaceGrinWideIconRegularDuotone, FaceGrinWideIconThin as FaceGrinWideIconThinDuotone } from "../static/duotone/f.js";
import { FaceGrinWideIconLight as FaceGrinWideIconLightSharp, FaceGrinWideIconRegular as FaceGrinWideIconRegularSharp, FaceGrinWideIconSolid as FaceGrinWideIconSolidSharp, FaceGrinWideIconThin as FaceGrinWideIconThinSharp } from "../static/sharp/f.js";
import { FaceGrinWideIconLight as FaceGrinWideIconLightSharpDuotone, FaceGrinWideIconRegular as FaceGrinWideIconRegularSharpDuotone, FaceGrinWideIconSolid as FaceGrinWideIconSolidSharpDuotone, FaceGrinWideIconThin as FaceGrinWideIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceGrinWideIconLightClassic,
    "regular": FaceGrinWideIconRegularClassic,
    "solid": FaceGrinWideIconSolidClassic,
    "thin": FaceGrinWideIconThinClassic,
  },
  "duotone": {
    "default": FaceGrinWideIconDefaultDuotone,
    "light": FaceGrinWideIconLightDuotone,
    "regular": FaceGrinWideIconRegularDuotone,
    "thin": FaceGrinWideIconThinDuotone,
  },
  "sharp": {
    "light": FaceGrinWideIconLightSharp,
    "regular": FaceGrinWideIconRegularSharp,
    "solid": FaceGrinWideIconSolidSharp,
    "thin": FaceGrinWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceGrinWideIconLightSharpDuotone,
    "regular": FaceGrinWideIconRegularSharpDuotone,
    "solid": FaceGrinWideIconSolidSharpDuotone,
    "thin": FaceGrinWideIconThinSharpDuotone,
  },
};

export const FaceGrinWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
