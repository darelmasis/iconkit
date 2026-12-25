import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceRelievedIconLight as FaceRelievedIconLightClassic, FaceRelievedIconRegular as FaceRelievedIconRegularClassic, FaceRelievedIconSolid as FaceRelievedIconSolidClassic, FaceRelievedIconThin as FaceRelievedIconThinClassic } from "../static/classic/f.js";
import { FaceRelievedIconDefault as FaceRelievedIconDefaultDuotone, FaceRelievedIconLight as FaceRelievedIconLightDuotone, FaceRelievedIconRegular as FaceRelievedIconRegularDuotone, FaceRelievedIconThin as FaceRelievedIconThinDuotone } from "../static/duotone/f.js";
import { FaceRelievedIconLight as FaceRelievedIconLightSharp, FaceRelievedIconRegular as FaceRelievedIconRegularSharp, FaceRelievedIconSolid as FaceRelievedIconSolidSharp, FaceRelievedIconThin as FaceRelievedIconThinSharp } from "../static/sharp/f.js";
import { FaceRelievedIconLight as FaceRelievedIconLightSharpDuotone, FaceRelievedIconRegular as FaceRelievedIconRegularSharpDuotone, FaceRelievedIconSolid as FaceRelievedIconSolidSharpDuotone, FaceRelievedIconThin as FaceRelievedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceRelievedIconLightClassic,
    "regular": FaceRelievedIconRegularClassic,
    "solid": FaceRelievedIconSolidClassic,
    "thin": FaceRelievedIconThinClassic,
  },
  "duotone": {
    "default": FaceRelievedIconDefaultDuotone,
    "light": FaceRelievedIconLightDuotone,
    "regular": FaceRelievedIconRegularDuotone,
    "thin": FaceRelievedIconThinDuotone,
  },
  "sharp": {
    "light": FaceRelievedIconLightSharp,
    "regular": FaceRelievedIconRegularSharp,
    "solid": FaceRelievedIconSolidSharp,
    "thin": FaceRelievedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceRelievedIconLightSharpDuotone,
    "regular": FaceRelievedIconRegularSharpDuotone,
    "solid": FaceRelievedIconSolidSharpDuotone,
    "thin": FaceRelievedIconThinSharpDuotone,
  },
};

export const FaceRelievedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
