import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EraserIconLight as EraserIconLightClassic, EraserIconRegular as EraserIconRegularClassic, EraserIconSolid as EraserIconSolidClassic, EraserIconThin as EraserIconThinClassic } from "../static/classic/e.js";
import { EraserIconDefault as EraserIconDefaultDuotone, EraserIconLight as EraserIconLightDuotone, EraserIconRegular as EraserIconRegularDuotone, EraserIconThin as EraserIconThinDuotone } from "../static/duotone/e.js";
import { EraserIconLight as EraserIconLightSharp, EraserIconRegular as EraserIconRegularSharp, EraserIconSolid as EraserIconSolidSharp, EraserIconThin as EraserIconThinSharp } from "../static/sharp/e.js";
import { EraserIconLight as EraserIconLightSharpDuotone, EraserIconRegular as EraserIconRegularSharpDuotone, EraserIconSolid as EraserIconSolidSharpDuotone, EraserIconThin as EraserIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EraserIconLightClassic,
    "regular": EraserIconRegularClassic,
    "solid": EraserIconSolidClassic,
    "thin": EraserIconThinClassic,
  },
  "duotone": {
    "default": EraserIconDefaultDuotone,
    "light": EraserIconLightDuotone,
    "regular": EraserIconRegularDuotone,
    "thin": EraserIconThinDuotone,
  },
  "sharp": {
    "light": EraserIconLightSharp,
    "regular": EraserIconRegularSharp,
    "solid": EraserIconSolidSharp,
    "thin": EraserIconThinSharp,
  },
  "sharp-duotone": {
    "light": EraserIconLightSharpDuotone,
    "regular": EraserIconRegularSharpDuotone,
    "solid": EraserIconSolidSharpDuotone,
    "thin": EraserIconThinSharpDuotone,
  },
};

export const EraserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
