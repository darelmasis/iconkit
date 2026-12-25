import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KaabaIconLight as KaabaIconLightClassic, KaabaIconRegular as KaabaIconRegularClassic, KaabaIconSolid as KaabaIconSolidClassic, KaabaIconThin as KaabaIconThinClassic } from "../static/classic/k.js";
import { KaabaIconDefault as KaabaIconDefaultDuotone, KaabaIconLight as KaabaIconLightDuotone, KaabaIconRegular as KaabaIconRegularDuotone, KaabaIconThin as KaabaIconThinDuotone } from "../static/duotone/k.js";
import { KaabaIconLight as KaabaIconLightSharp, KaabaIconRegular as KaabaIconRegularSharp, KaabaIconSolid as KaabaIconSolidSharp, KaabaIconThin as KaabaIconThinSharp } from "../static/sharp/k.js";
import { KaabaIconLight as KaabaIconLightSharpDuotone, KaabaIconRegular as KaabaIconRegularSharpDuotone, KaabaIconSolid as KaabaIconSolidSharpDuotone, KaabaIconThin as KaabaIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KaabaIconLightClassic,
    "regular": KaabaIconRegularClassic,
    "solid": KaabaIconSolidClassic,
    "thin": KaabaIconThinClassic,
  },
  "duotone": {
    "default": KaabaIconDefaultDuotone,
    "light": KaabaIconLightDuotone,
    "regular": KaabaIconRegularDuotone,
    "thin": KaabaIconThinDuotone,
  },
  "sharp": {
    "light": KaabaIconLightSharp,
    "regular": KaabaIconRegularSharp,
    "solid": KaabaIconSolidSharp,
    "thin": KaabaIconThinSharp,
  },
  "sharp-duotone": {
    "light": KaabaIconLightSharpDuotone,
    "regular": KaabaIconRegularSharpDuotone,
    "solid": KaabaIconSolidSharpDuotone,
    "thin": KaabaIconThinSharpDuotone,
  },
};

export const KaabaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
