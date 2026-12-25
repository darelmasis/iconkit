import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceDisappointedIconLight as FaceDisappointedIconLightClassic, FaceDisappointedIconRegular as FaceDisappointedIconRegularClassic, FaceDisappointedIconSolid as FaceDisappointedIconSolidClassic, FaceDisappointedIconThin as FaceDisappointedIconThinClassic } from "../static/classic/f.js";
import { FaceDisappointedIconDefault as FaceDisappointedIconDefaultDuotone, FaceDisappointedIconLight as FaceDisappointedIconLightDuotone, FaceDisappointedIconRegular as FaceDisappointedIconRegularDuotone, FaceDisappointedIconThin as FaceDisappointedIconThinDuotone } from "../static/duotone/f.js";
import { FaceDisappointedIconLight as FaceDisappointedIconLightSharp, FaceDisappointedIconRegular as FaceDisappointedIconRegularSharp, FaceDisappointedIconSolid as FaceDisappointedIconSolidSharp, FaceDisappointedIconThin as FaceDisappointedIconThinSharp } from "../static/sharp/f.js";
import { FaceDisappointedIconLight as FaceDisappointedIconLightSharpDuotone, FaceDisappointedIconRegular as FaceDisappointedIconRegularSharpDuotone, FaceDisappointedIconSolid as FaceDisappointedIconSolidSharpDuotone, FaceDisappointedIconThin as FaceDisappointedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceDisappointedIconLightClassic,
    "regular": FaceDisappointedIconRegularClassic,
    "solid": FaceDisappointedIconSolidClassic,
    "thin": FaceDisappointedIconThinClassic,
  },
  "duotone": {
    "default": FaceDisappointedIconDefaultDuotone,
    "light": FaceDisappointedIconLightDuotone,
    "regular": FaceDisappointedIconRegularDuotone,
    "thin": FaceDisappointedIconThinDuotone,
  },
  "sharp": {
    "light": FaceDisappointedIconLightSharp,
    "regular": FaceDisappointedIconRegularSharp,
    "solid": FaceDisappointedIconSolidSharp,
    "thin": FaceDisappointedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceDisappointedIconLightSharpDuotone,
    "regular": FaceDisappointedIconRegularSharpDuotone,
    "solid": FaceDisappointedIconSolidSharpDuotone,
    "thin": FaceDisappointedIconThinSharpDuotone,
  },
};

export const FaceDisappointedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
