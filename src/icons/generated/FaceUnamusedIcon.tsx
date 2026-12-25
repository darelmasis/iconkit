import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceUnamusedIconLight as FaceUnamusedIconLightClassic, FaceUnamusedIconRegular as FaceUnamusedIconRegularClassic, FaceUnamusedIconSolid as FaceUnamusedIconSolidClassic, FaceUnamusedIconThin as FaceUnamusedIconThinClassic } from "../static/classic/f.js";
import { FaceUnamusedIconDefault as FaceUnamusedIconDefaultDuotone, FaceUnamusedIconLight as FaceUnamusedIconLightDuotone, FaceUnamusedIconRegular as FaceUnamusedIconRegularDuotone, FaceUnamusedIconThin as FaceUnamusedIconThinDuotone } from "../static/duotone/f.js";
import { FaceUnamusedIconLight as FaceUnamusedIconLightSharp, FaceUnamusedIconRegular as FaceUnamusedIconRegularSharp, FaceUnamusedIconSolid as FaceUnamusedIconSolidSharp, FaceUnamusedIconThin as FaceUnamusedIconThinSharp } from "../static/sharp/f.js";
import { FaceUnamusedIconLight as FaceUnamusedIconLightSharpDuotone, FaceUnamusedIconRegular as FaceUnamusedIconRegularSharpDuotone, FaceUnamusedIconSolid as FaceUnamusedIconSolidSharpDuotone, FaceUnamusedIconThin as FaceUnamusedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceUnamusedIconLightClassic,
    "regular": FaceUnamusedIconRegularClassic,
    "solid": FaceUnamusedIconSolidClassic,
    "thin": FaceUnamusedIconThinClassic,
  },
  "duotone": {
    "default": FaceUnamusedIconDefaultDuotone,
    "light": FaceUnamusedIconLightDuotone,
    "regular": FaceUnamusedIconRegularDuotone,
    "thin": FaceUnamusedIconThinDuotone,
  },
  "sharp": {
    "light": FaceUnamusedIconLightSharp,
    "regular": FaceUnamusedIconRegularSharp,
    "solid": FaceUnamusedIconSolidSharp,
    "thin": FaceUnamusedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceUnamusedIconLightSharpDuotone,
    "regular": FaceUnamusedIconRegularSharpDuotone,
    "solid": FaceUnamusedIconSolidSharpDuotone,
    "thin": FaceUnamusedIconThinSharpDuotone,
  },
};

export const FaceUnamusedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
