import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeHighIconLight as VolumeHighIconLightClassic, VolumeHighIconRegular as VolumeHighIconRegularClassic, VolumeHighIconSolid as VolumeHighIconSolidClassic, VolumeHighIconThin as VolumeHighIconThinClassic } from "../static/classic/v.js";
import { VolumeHighIconDefault as VolumeHighIconDefaultDuotone, VolumeHighIconLight as VolumeHighIconLightDuotone, VolumeHighIconRegular as VolumeHighIconRegularDuotone, VolumeHighIconThin as VolumeHighIconThinDuotone } from "../static/duotone/v.js";
import { VolumeHighIconLight as VolumeHighIconLightSharp, VolumeHighIconRegular as VolumeHighIconRegularSharp, VolumeHighIconSolid as VolumeHighIconSolidSharp, VolumeHighIconThin as VolumeHighIconThinSharp } from "../static/sharp/v.js";
import { VolumeHighIconLight as VolumeHighIconLightSharpDuotone, VolumeHighIconRegular as VolumeHighIconRegularSharpDuotone, VolumeHighIconSolid as VolumeHighIconSolidSharpDuotone, VolumeHighIconThin as VolumeHighIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolumeHighIconLightClassic,
    "regular": VolumeHighIconRegularClassic,
    "solid": VolumeHighIconSolidClassic,
    "thin": VolumeHighIconThinClassic,
  },
  "duotone": {
    "default": VolumeHighIconDefaultDuotone,
    "light": VolumeHighIconLightDuotone,
    "regular": VolumeHighIconRegularDuotone,
    "thin": VolumeHighIconThinDuotone,
  },
  "sharp": {
    "light": VolumeHighIconLightSharp,
    "regular": VolumeHighIconRegularSharp,
    "solid": VolumeHighIconSolidSharp,
    "thin": VolumeHighIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeHighIconLightSharpDuotone,
    "regular": VolumeHighIconRegularSharpDuotone,
    "solid": VolumeHighIconSolidSharpDuotone,
    "thin": VolumeHighIconThinSharpDuotone,
  },
};

export const VolumeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
