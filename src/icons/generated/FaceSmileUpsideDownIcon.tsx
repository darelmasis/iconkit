import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceSmileUpsideDownIconLight as FaceSmileUpsideDownIconLightClassic, FaceSmileUpsideDownIconRegular as FaceSmileUpsideDownIconRegularClassic, FaceSmileUpsideDownIconSolid as FaceSmileUpsideDownIconSolidClassic, FaceSmileUpsideDownIconThin as FaceSmileUpsideDownIconThinClassic } from "../static/classic/f.js";
import { FaceSmileUpsideDownIconDefault as FaceSmileUpsideDownIconDefaultDuotone, FaceSmileUpsideDownIconLight as FaceSmileUpsideDownIconLightDuotone, FaceSmileUpsideDownIconRegular as FaceSmileUpsideDownIconRegularDuotone, FaceSmileUpsideDownIconThin as FaceSmileUpsideDownIconThinDuotone } from "../static/duotone/f.js";
import { FaceSmileUpsideDownIconLight as FaceSmileUpsideDownIconLightSharp, FaceSmileUpsideDownIconRegular as FaceSmileUpsideDownIconRegularSharp, FaceSmileUpsideDownIconSolid as FaceSmileUpsideDownIconSolidSharp, FaceSmileUpsideDownIconThin as FaceSmileUpsideDownIconThinSharp } from "../static/sharp/f.js";
import { FaceSmileUpsideDownIconLight as FaceSmileUpsideDownIconLightSharpDuotone, FaceSmileUpsideDownIconRegular as FaceSmileUpsideDownIconRegularSharpDuotone, FaceSmileUpsideDownIconSolid as FaceSmileUpsideDownIconSolidSharpDuotone, FaceSmileUpsideDownIconThin as FaceSmileUpsideDownIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceSmileUpsideDownIconLightClassic,
    "regular": FaceSmileUpsideDownIconRegularClassic,
    "solid": FaceSmileUpsideDownIconSolidClassic,
    "thin": FaceSmileUpsideDownIconThinClassic,
  },
  "duotone": {
    "default": FaceSmileUpsideDownIconDefaultDuotone,
    "light": FaceSmileUpsideDownIconLightDuotone,
    "regular": FaceSmileUpsideDownIconRegularDuotone,
    "thin": FaceSmileUpsideDownIconThinDuotone,
  },
  "sharp": {
    "light": FaceSmileUpsideDownIconLightSharp,
    "regular": FaceSmileUpsideDownIconRegularSharp,
    "solid": FaceSmileUpsideDownIconSolidSharp,
    "thin": FaceSmileUpsideDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceSmileUpsideDownIconLightSharpDuotone,
    "regular": FaceSmileUpsideDownIconRegularSharpDuotone,
    "solid": FaceSmileUpsideDownIconSolidSharpDuotone,
    "thin": FaceSmileUpsideDownIconThinSharpDuotone,
  },
};

export const FaceSmileUpsideDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
