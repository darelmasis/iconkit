import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsStrokeIconLight as MarsStrokeIconLightClassic, MarsStrokeIconRegular as MarsStrokeIconRegularClassic, MarsStrokeIconSolid as MarsStrokeIconSolidClassic, MarsStrokeIconThin as MarsStrokeIconThinClassic } from "../static/classic/m.js";
import { MarsStrokeIconDefault as MarsStrokeIconDefaultDuotone, MarsStrokeIconLight as MarsStrokeIconLightDuotone, MarsStrokeIconRegular as MarsStrokeIconRegularDuotone, MarsStrokeIconThin as MarsStrokeIconThinDuotone } from "../static/duotone/m.js";
import { MarsStrokeIconLight as MarsStrokeIconLightSharp, MarsStrokeIconRegular as MarsStrokeIconRegularSharp, MarsStrokeIconSolid as MarsStrokeIconSolidSharp, MarsStrokeIconThin as MarsStrokeIconThinSharp } from "../static/sharp/m.js";
import { MarsStrokeIconLight as MarsStrokeIconLightSharpDuotone, MarsStrokeIconRegular as MarsStrokeIconRegularSharpDuotone, MarsStrokeIconSolid as MarsStrokeIconSolidSharpDuotone, MarsStrokeIconThin as MarsStrokeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsStrokeIconLightClassic,
    "regular": MarsStrokeIconRegularClassic,
    "solid": MarsStrokeIconSolidClassic,
    "thin": MarsStrokeIconThinClassic,
  },
  "duotone": {
    "default": MarsStrokeIconDefaultDuotone,
    "light": MarsStrokeIconLightDuotone,
    "regular": MarsStrokeIconRegularDuotone,
    "thin": MarsStrokeIconThinDuotone,
  },
  "sharp": {
    "light": MarsStrokeIconLightSharp,
    "regular": MarsStrokeIconRegularSharp,
    "solid": MarsStrokeIconSolidSharp,
    "thin": MarsStrokeIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsStrokeIconLightSharpDuotone,
    "regular": MarsStrokeIconRegularSharpDuotone,
    "solid": MarsStrokeIconSolidSharpDuotone,
    "thin": MarsStrokeIconThinSharpDuotone,
  },
};

export const MarsStrokeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
