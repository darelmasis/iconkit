import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StoolIconLight as StoolIconLightClassic, StoolIconRegular as StoolIconRegularClassic, StoolIconSolid as StoolIconSolidClassic, StoolIconThin as StoolIconThinClassic } from "../static/classic/s.js";
import { StoolIconDefault as StoolIconDefaultDuotone, StoolIconLight as StoolIconLightDuotone, StoolIconRegular as StoolIconRegularDuotone, StoolIconThin as StoolIconThinDuotone } from "../static/duotone/s.js";
import { StoolIconLight as StoolIconLightSharp, StoolIconRegular as StoolIconRegularSharp, StoolIconSolid as StoolIconSolidSharp, StoolIconThin as StoolIconThinSharp } from "../static/sharp/s.js";
import { StoolIconLight as StoolIconLightSharpDuotone, StoolIconRegular as StoolIconRegularSharpDuotone, StoolIconSolid as StoolIconSolidSharpDuotone, StoolIconThin as StoolIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StoolIconLightClassic,
    "regular": StoolIconRegularClassic,
    "solid": StoolIconSolidClassic,
    "thin": StoolIconThinClassic,
  },
  "duotone": {
    "default": StoolIconDefaultDuotone,
    "light": StoolIconLightDuotone,
    "regular": StoolIconRegularDuotone,
    "thin": StoolIconThinDuotone,
  },
  "sharp": {
    "light": StoolIconLightSharp,
    "regular": StoolIconRegularSharp,
    "solid": StoolIconSolidSharp,
    "thin": StoolIconThinSharp,
  },
  "sharp-duotone": {
    "light": StoolIconLightSharpDuotone,
    "regular": StoolIconRegularSharpDuotone,
    "solid": StoolIconSolidSharpDuotone,
    "thin": StoolIconThinSharpDuotone,
  },
};

export const StoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
