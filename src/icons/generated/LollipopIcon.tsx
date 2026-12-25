import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LollipopIconLight as LollipopIconLightClassic, LollipopIconRegular as LollipopIconRegularClassic, LollipopIconSolid as LollipopIconSolidClassic, LollipopIconThin as LollipopIconThinClassic } from "../static/classic/l.js";
import { LollipopIconDefault as LollipopIconDefaultDuotone, LollipopIconLight as LollipopIconLightDuotone, LollipopIconRegular as LollipopIconRegularDuotone, LollipopIconThin as LollipopIconThinDuotone } from "../static/duotone/l.js";
import { LollipopIconLight as LollipopIconLightSharp, LollipopIconRegular as LollipopIconRegularSharp, LollipopIconSolid as LollipopIconSolidSharp, LollipopIconThin as LollipopIconThinSharp } from "../static/sharp/l.js";
import { LollipopIconLight as LollipopIconLightSharpDuotone, LollipopIconRegular as LollipopIconRegularSharpDuotone, LollipopIconSolid as LollipopIconSolidSharpDuotone, LollipopIconThin as LollipopIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LollipopIconLightClassic,
    "regular": LollipopIconRegularClassic,
    "solid": LollipopIconSolidClassic,
    "thin": LollipopIconThinClassic,
  },
  "duotone": {
    "default": LollipopIconDefaultDuotone,
    "light": LollipopIconLightDuotone,
    "regular": LollipopIconRegularDuotone,
    "thin": LollipopIconThinDuotone,
  },
  "sharp": {
    "light": LollipopIconLightSharp,
    "regular": LollipopIconRegularSharp,
    "solid": LollipopIconSolidSharp,
    "thin": LollipopIconThinSharp,
  },
  "sharp-duotone": {
    "light": LollipopIconLightSharpDuotone,
    "regular": LollipopIconRegularSharpDuotone,
    "solid": LollipopIconSolidSharpDuotone,
    "thin": LollipopIconThinSharpDuotone,
  },
};

export const LollipopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
