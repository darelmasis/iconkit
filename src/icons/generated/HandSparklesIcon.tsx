import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandSparklesIconLight as HandSparklesIconLightClassic, HandSparklesIconRegular as HandSparklesIconRegularClassic, HandSparklesIconSolid as HandSparklesIconSolidClassic, HandSparklesIconThin as HandSparklesIconThinClassic } from "../static/classic/h.js";
import { HandSparklesIconDefault as HandSparklesIconDefaultDuotone, HandSparklesIconLight as HandSparklesIconLightDuotone, HandSparklesIconRegular as HandSparklesIconRegularDuotone, HandSparklesIconThin as HandSparklesIconThinDuotone } from "../static/duotone/h.js";
import { HandSparklesIconLight as HandSparklesIconLightSharp, HandSparklesIconRegular as HandSparklesIconRegularSharp, HandSparklesIconSolid as HandSparklesIconSolidSharp, HandSparklesIconThin as HandSparklesIconThinSharp } from "../static/sharp/h.js";
import { HandSparklesIconLight as HandSparklesIconLightSharpDuotone, HandSparklesIconRegular as HandSparklesIconRegularSharpDuotone, HandSparklesIconSolid as HandSparklesIconSolidSharpDuotone, HandSparklesIconThin as HandSparklesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandSparklesIconLightClassic,
    "regular": HandSparklesIconRegularClassic,
    "solid": HandSparklesIconSolidClassic,
    "thin": HandSparklesIconThinClassic,
  },
  "duotone": {
    "default": HandSparklesIconDefaultDuotone,
    "light": HandSparklesIconLightDuotone,
    "regular": HandSparklesIconRegularDuotone,
    "thin": HandSparklesIconThinDuotone,
  },
  "sharp": {
    "light": HandSparklesIconLightSharp,
    "regular": HandSparklesIconRegularSharp,
    "solid": HandSparklesIconSolidSharp,
    "thin": HandSparklesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandSparklesIconLightSharpDuotone,
    "regular": HandSparklesIconRegularSharpDuotone,
    "solid": HandSparklesIconSolidSharpDuotone,
    "thin": HandSparklesIconThinSharpDuotone,
  },
};

export const HandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
