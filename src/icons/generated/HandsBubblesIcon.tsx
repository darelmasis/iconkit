import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsBubblesIconLight as HandsBubblesIconLightClassic, HandsBubblesIconRegular as HandsBubblesIconRegularClassic, HandsBubblesIconSolid as HandsBubblesIconSolidClassic, HandsBubblesIconThin as HandsBubblesIconThinClassic } from "../static/classic/h.js";
import { HandsBubblesIconDefault as HandsBubblesIconDefaultDuotone, HandsBubblesIconLight as HandsBubblesIconLightDuotone, HandsBubblesIconRegular as HandsBubblesIconRegularDuotone, HandsBubblesIconThin as HandsBubblesIconThinDuotone } from "../static/duotone/h.js";
import { HandsBubblesIconLight as HandsBubblesIconLightSharp, HandsBubblesIconRegular as HandsBubblesIconRegularSharp, HandsBubblesIconSolid as HandsBubblesIconSolidSharp, HandsBubblesIconThin as HandsBubblesIconThinSharp } from "../static/sharp/h.js";
import { HandsBubblesIconLight as HandsBubblesIconLightSharpDuotone, HandsBubblesIconRegular as HandsBubblesIconRegularSharpDuotone, HandsBubblesIconSolid as HandsBubblesIconSolidSharpDuotone, HandsBubblesIconThin as HandsBubblesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsBubblesIconLightClassic,
    "regular": HandsBubblesIconRegularClassic,
    "solid": HandsBubblesIconSolidClassic,
    "thin": HandsBubblesIconThinClassic,
  },
  "duotone": {
    "default": HandsBubblesIconDefaultDuotone,
    "light": HandsBubblesIconLightDuotone,
    "regular": HandsBubblesIconRegularDuotone,
    "thin": HandsBubblesIconThinDuotone,
  },
  "sharp": {
    "light": HandsBubblesIconLightSharp,
    "regular": HandsBubblesIconRegularSharp,
    "solid": HandsBubblesIconSolidSharp,
    "thin": HandsBubblesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsBubblesIconLightSharpDuotone,
    "regular": HandsBubblesIconRegularSharpDuotone,
    "solid": HandsBubblesIconSolidSharpDuotone,
    "thin": HandsBubblesIconThinSharpDuotone,
  },
};

export const HandsBubblesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
