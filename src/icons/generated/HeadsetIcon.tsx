import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadsetIconLight as HeadsetIconLightClassic, HeadsetIconRegular as HeadsetIconRegularClassic, HeadsetIconSolid as HeadsetIconSolidClassic, HeadsetIconThin as HeadsetIconThinClassic } from "../static/classic/h.js";
import { HeadsetIconDefault as HeadsetIconDefaultDuotone, HeadsetIconLight as HeadsetIconLightDuotone, HeadsetIconRegular as HeadsetIconRegularDuotone, HeadsetIconThin as HeadsetIconThinDuotone } from "../static/duotone/h.js";
import { HeadsetIconLight as HeadsetIconLightSharp, HeadsetIconRegular as HeadsetIconRegularSharp, HeadsetIconSolid as HeadsetIconSolidSharp, HeadsetIconThin as HeadsetIconThinSharp } from "../static/sharp/h.js";
import { HeadsetIconLight as HeadsetIconLightSharpDuotone, HeadsetIconRegular as HeadsetIconRegularSharpDuotone, HeadsetIconSolid as HeadsetIconSolidSharpDuotone, HeadsetIconThin as HeadsetIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadsetIconLightClassic,
    "regular": HeadsetIconRegularClassic,
    "solid": HeadsetIconSolidClassic,
    "thin": HeadsetIconThinClassic,
  },
  "duotone": {
    "default": HeadsetIconDefaultDuotone,
    "light": HeadsetIconLightDuotone,
    "regular": HeadsetIconRegularDuotone,
    "thin": HeadsetIconThinDuotone,
  },
  "sharp": {
    "light": HeadsetIconLightSharp,
    "regular": HeadsetIconRegularSharp,
    "solid": HeadsetIconSolidSharp,
    "thin": HeadsetIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadsetIconLightSharpDuotone,
    "regular": HeadsetIconRegularSharpDuotone,
    "solid": HeadsetIconSolidSharpDuotone,
    "thin": HeadsetIconThinSharpDuotone,
  },
};

export const HeadsetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
