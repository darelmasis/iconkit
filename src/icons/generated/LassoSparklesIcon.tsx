import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LassoSparklesIconLight as LassoSparklesIconLightClassic, LassoSparklesIconRegular as LassoSparklesIconRegularClassic, LassoSparklesIconSolid as LassoSparklesIconSolidClassic, LassoSparklesIconThin as LassoSparklesIconThinClassic } from "../static/classic/l.js";
import { LassoSparklesIconDefault as LassoSparklesIconDefaultDuotone, LassoSparklesIconLight as LassoSparklesIconLightDuotone, LassoSparklesIconRegular as LassoSparklesIconRegularDuotone, LassoSparklesIconThin as LassoSparklesIconThinDuotone } from "../static/duotone/l.js";
import { LassoSparklesIconLight as LassoSparklesIconLightSharp, LassoSparklesIconRegular as LassoSparklesIconRegularSharp, LassoSparklesIconSolid as LassoSparklesIconSolidSharp, LassoSparklesIconThin as LassoSparklesIconThinSharp } from "../static/sharp/l.js";
import { LassoSparklesIconLight as LassoSparklesIconLightSharpDuotone, LassoSparklesIconRegular as LassoSparklesIconRegularSharpDuotone, LassoSparklesIconSolid as LassoSparklesIconSolidSharpDuotone, LassoSparklesIconThin as LassoSparklesIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LassoSparklesIconLightClassic,
    "regular": LassoSparklesIconRegularClassic,
    "solid": LassoSparklesIconSolidClassic,
    "thin": LassoSparklesIconThinClassic,
  },
  "duotone": {
    "default": LassoSparklesIconDefaultDuotone,
    "light": LassoSparklesIconLightDuotone,
    "regular": LassoSparklesIconRegularDuotone,
    "thin": LassoSparklesIconThinDuotone,
  },
  "sharp": {
    "light": LassoSparklesIconLightSharp,
    "regular": LassoSparklesIconRegularSharp,
    "solid": LassoSparklesIconSolidSharp,
    "thin": LassoSparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": LassoSparklesIconLightSharpDuotone,
    "regular": LassoSparklesIconRegularSharpDuotone,
    "solid": LassoSparklesIconSolidSharpDuotone,
    "thin": LassoSparklesIconThinSharpDuotone,
  },
};

export const LassoSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
