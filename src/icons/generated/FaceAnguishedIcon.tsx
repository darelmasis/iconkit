import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceAnguishedIconLight as FaceAnguishedIconLightClassic, FaceAnguishedIconRegular as FaceAnguishedIconRegularClassic, FaceAnguishedIconSolid as FaceAnguishedIconSolidClassic, FaceAnguishedIconThin as FaceAnguishedIconThinClassic } from "../static/classic/f.js";
import { FaceAnguishedIconDefault as FaceAnguishedIconDefaultDuotone, FaceAnguishedIconLight as FaceAnguishedIconLightDuotone, FaceAnguishedIconRegular as FaceAnguishedIconRegularDuotone, FaceAnguishedIconThin as FaceAnguishedIconThinDuotone } from "../static/duotone/f.js";
import { FaceAnguishedIconLight as FaceAnguishedIconLightSharp, FaceAnguishedIconRegular as FaceAnguishedIconRegularSharp, FaceAnguishedIconSolid as FaceAnguishedIconSolidSharp, FaceAnguishedIconThin as FaceAnguishedIconThinSharp } from "../static/sharp/f.js";
import { FaceAnguishedIconLight as FaceAnguishedIconLightSharpDuotone, FaceAnguishedIconRegular as FaceAnguishedIconRegularSharpDuotone, FaceAnguishedIconSolid as FaceAnguishedIconSolidSharpDuotone, FaceAnguishedIconThin as FaceAnguishedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceAnguishedIconLightClassic,
    "regular": FaceAnguishedIconRegularClassic,
    "solid": FaceAnguishedIconSolidClassic,
    "thin": FaceAnguishedIconThinClassic,
  },
  "duotone": {
    "default": FaceAnguishedIconDefaultDuotone,
    "light": FaceAnguishedIconLightDuotone,
    "regular": FaceAnguishedIconRegularDuotone,
    "thin": FaceAnguishedIconThinDuotone,
  },
  "sharp": {
    "light": FaceAnguishedIconLightSharp,
    "regular": FaceAnguishedIconRegularSharp,
    "solid": FaceAnguishedIconSolidSharp,
    "thin": FaceAnguishedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceAnguishedIconLightSharpDuotone,
    "regular": FaceAnguishedIconRegularSharpDuotone,
    "solid": FaceAnguishedIconSolidSharpDuotone,
    "thin": FaceAnguishedIconThinSharpDuotone,
  },
};

export const FaceAnguishedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
