import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LeoIconLight as LeoIconLightClassic, LeoIconRegular as LeoIconRegularClassic, LeoIconSolid as LeoIconSolidClassic, LeoIconThin as LeoIconThinClassic } from "../static/classic/l.js";
import { LeoIconLight as LeoIconLightDuotone, LeoIconRegular as LeoIconRegularDuotone, LeoIconThin as LeoIconThinDuotone } from "../static/duotone/l.js";
import { LeoIconLight as LeoIconLightSharp, LeoIconRegular as LeoIconRegularSharp, LeoIconSolid as LeoIconSolidSharp, LeoIconThin as LeoIconThinSharp } from "../static/sharp/l.js";
import { LeoIconLight as LeoIconLightSharpDuotone, LeoIconRegular as LeoIconRegularSharpDuotone, LeoIconThin as LeoIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LeoIconLightClassic,
    "regular": LeoIconRegularClassic,
    "solid": LeoIconSolidClassic,
    "thin": LeoIconThinClassic,
  },
  "duotone": {
    "light": LeoIconLightDuotone,
    "regular": LeoIconRegularDuotone,
    "thin": LeoIconThinDuotone,
  },
  "sharp": {
    "light": LeoIconLightSharp,
    "regular": LeoIconRegularSharp,
    "solid": LeoIconSolidSharp,
    "thin": LeoIconThinSharp,
  },
  "sharp-duotone": {
    "light": LeoIconLightSharpDuotone,
    "regular": LeoIconRegularSharpDuotone,
    "thin": LeoIconThinSharpDuotone,
  },
};

export const LeoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
