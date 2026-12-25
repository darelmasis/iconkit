import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MarsStrokeHIconLight as MarsStrokeHIconLightClassic, MarsStrokeHIconRegular as MarsStrokeHIconRegularClassic, MarsStrokeHIconSolid as MarsStrokeHIconSolidClassic, MarsStrokeHIconThin as MarsStrokeHIconThinClassic } from "../static/classic/m.js";
import { MarsStrokeHIconDefault as MarsStrokeHIconDefaultDuotone, MarsStrokeHIconLight as MarsStrokeHIconLightDuotone, MarsStrokeHIconRegular as MarsStrokeHIconRegularDuotone, MarsStrokeHIconThin as MarsStrokeHIconThinDuotone } from "../static/duotone/m.js";
import { MarsStrokeHIconLight as MarsStrokeHIconLightSharp, MarsStrokeHIconRegular as MarsStrokeHIconRegularSharp, MarsStrokeHIconSolid as MarsStrokeHIconSolidSharp, MarsStrokeHIconThin as MarsStrokeHIconThinSharp } from "../static/sharp/m.js";
import { MarsStrokeHIconLight as MarsStrokeHIconLightSharpDuotone, MarsStrokeHIconRegular as MarsStrokeHIconRegularSharpDuotone, MarsStrokeHIconSolid as MarsStrokeHIconSolidSharpDuotone, MarsStrokeHIconThin as MarsStrokeHIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MarsStrokeHIconLightClassic,
    "regular": MarsStrokeHIconRegularClassic,
    "solid": MarsStrokeHIconSolidClassic,
    "thin": MarsStrokeHIconThinClassic,
  },
  "duotone": {
    "default": MarsStrokeHIconDefaultDuotone,
    "light": MarsStrokeHIconLightDuotone,
    "regular": MarsStrokeHIconRegularDuotone,
    "thin": MarsStrokeHIconThinDuotone,
  },
  "sharp": {
    "light": MarsStrokeHIconLightSharp,
    "regular": MarsStrokeHIconRegularSharp,
    "solid": MarsStrokeHIconSolidSharp,
    "thin": MarsStrokeHIconThinSharp,
  },
  "sharp-duotone": {
    "light": MarsStrokeHIconLightSharpDuotone,
    "regular": MarsStrokeHIconRegularSharpDuotone,
    "solid": MarsStrokeHIconSolidSharpDuotone,
    "thin": MarsStrokeHIconThinSharpDuotone,
  },
};

export const MarsStrokeHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
